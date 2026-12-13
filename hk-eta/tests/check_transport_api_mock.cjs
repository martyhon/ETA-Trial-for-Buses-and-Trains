const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const js = html.match(/<script>\s*([\s\S]*?)\s*<\/script>/)[1];
class Element {
  constructor(name='div') { this.name=name; this.nodes=[]; this.value=''; this.placeholder=''; this.style={}; this.className=''; this.attrs={};this.classList={add:()=>{}, remove:()=>{},contains:()=>false};this.parentElement=new Proxy({}, {get:()=> this.classList}); }
  append(...children){this.nodes.push(...children);}
  appendChild(x){this.nodes.push(x);return x;}
  replaceChildren(...children){this.nodes=[...children];this._text='';}
  set textContent(v){this._text=String(v);this.nodes=[];}
  get textContent(){return [this._text||'',...this.nodes.map(x=>x.textContent)].join(' ');}
  set innerHTML(x){this._text=String(x);this.nodes=[];}
  get innerHTML(){return this._text||'';}
  get children(){return this.nodes;}
  addEventListener(ev,fn){this[`_${ev}`]=fn;}
}
const elements=new Map();
const doc = {
  createElement: t=>new Element(t),
  getElementById: x=> {if(!elements.has(x))elements.set(x,new Element());return elements.get(x);},
  querySelectorAll:()=>[],
  addEventListener:()=>{}
};
const mockData={
  'https://data.etagmb.gov.hk/route': {data:{routes:{HKI:['1','2'],KLN:['1'],NT:['1','10']}}},
  'https://data.etagmb.gov.hk/route/NT/1': {data:[{route_id:2000999,region:'NT',route_code:'1',description_en:'Normal',directions:[{route_seq:1,orig_en:'A',dest_en:'B'},{route_seq:2,orig_en:'B',dest_en:'A'}]},{route_id:2001000,description_en:'Special',directions:[{route_seq:1,orig_en:'C',dest_en:'D'}]}]},
  'https://data.etagmb.gov.hk/route-stop/2000999/1': {data:{route_stops:[{stop_seq:1,stop_id:1234,name_en:'North Stop'},{stop_seq:2,stop_id:5678,name_en:'South Stop'}]}},
  'https://data.etagmb.gov.hk/route-stop/2000999/2': {data:{route_stops:[{stop_seq:1,stop_id:5678,name_en:'South Stop'}]}},
  'https://data.etagmb.gov.hk/route-stop/2001000/1': {data:{route_stops:[{stop_seq:1,stop_id:9999,name_en:'Variant Stop'}]}},
  'https://data.etagmb.gov.hk/eta/route-stop/2000999/1/1': {data:{enabled:true,eta:[{diff:6,timestamp:'2026-12-13T13:16:00+08:00',remarks_en:'Scheduled'}]}},
  'https://www.sunferry.com.hk/eta/?route=CECC': {generated_timestamp:'2026-12-13T13:10:00+08:00',data:[{route_en:'Central to Cheung Chau',eta:new Date(Date.now()+600000).toISOString(),depart_time:'13:05',vesselcode:'FF8'}]},
  'https://www.sunferry.com.hk/eta/?route=CCCE': {data:[]},
  'https://www.hongkongwatertaxi.com.hk/eta/?route=CLHH': {data:[]},
};
const context=vm.createContext({window:{},navigator:{},document:doc,fetch:async url=>({ok:!!mockData[url],status:mockData[url]?200:404,json:async()=>mockData[url]}),console,setTimeout:()=>{},localStorage:{getItem:()=>null,setItem:()=>{}},Date,Intl,AbortController,clearTimeout});
vm.runInContext(js,context);
const ev=str=>vm.runInContext(str,context);
(async()=>{
  await ev('loadGmbRoutes()');
  assert.equal(ev('gmbRoutesCache.length'),5,'must preserve same route code across three regions');
  assert.equal(ev('gmbRoutesCache.filter(x=>x.route_code === "1").length'),3);
  const route=ev('gmbRoutesCache.find(x=>x.region === "NT" && x.route_code === "1")');
  assert.equal(route.region,'NT');
  await ev('loadGmbStops({route_code:"1",region:"NT"})');
  assert.match(doc.getElementById('gmb-stops-list').textContent,/North Stop/);
  assert.match(doc.getElementById('gmb-stops-list').textContent,/Variant Stop/);
  assert.doesNotMatch(doc.getElementById('gmb-stops-list').textContent,/GMB route stops:/);
  await ev('showGmbEta(2000999,1,1,"North Stop",1234,"1","NT")');
  assert.match(doc.getElementById('gmb-eta-list').textContent,/6 min/);
  const arr=ev('parseGmbEtaResponse({data:[{enabled:true,route_seq:2,stop_seq:4,eta:[{diff:3}]}]},2,4)');
  assert.equal(arr.entries[0].diff,3,'stop-ID response is an array');
  const err=ev('parseGmbEtaResponse({data:{enabled:false,description_en:"ETA paused"}},1,1)');
  assert.equal(err.message,'ETA paused');
  await ev('renderAdditionalFerryRoutes()');
  assert.equal(doc.getElementById('sun-ferry-routes').children.length,8);
  assert.equal(doc.getElementById('fortune-ferry-routes').children.length,10);
  await ev('selectedFerryRoute={operator:"sun",name:"Central ↔ Cheung Chau", codes:["CECC","CCCE"]}; fetchFerryEta()');
  assert.match(doc.getElementById('ferry-eta-list').textContent,/Central to Cheung Chau/);
  assert.match(doc.getElementById('ferry-eta-list').textContent,/Scheduled departures/);
  const view = doc.getElementById('ferry-eta-list');
  assert.doesNotMatch(view.children[0].textContent,/Scheduled departures/);
  assert.match(view.children[1].textContent,/02:20/);
  const fixed = Date.parse('2026-12-13T23:58:00+08:00');
  assert.equal(context.ferryArrival('00:04',fixed),fixed+360000);
  for(const x of [null,'','invalid','25:12','23:01','2026-12-12T23:58:00+08:00'])
    assert.equal(context.ferryArrival(x,fixed),null);
  context.fetch = async()=>{ throw Error('offline') };
  ev('loadFerryRoutes()');
  let count=0;
  for(const route of ev('[...ferryRoutesCache,...Object.entries(OTHER_FERRY_ROUTES).flatMap(([operator,rs])=>rs.map(r=>({...r,operator})))]')){
    context.testRoute=route;
    await ev('selectedFerryRoute=testRoute;fetchFerryEta()');
    for(const panel of view.children){
      assert.match(panel.textContent,/Scheduled departures/);
      assert.match(panel.textContent,/\d\d:\d\d/);
      assert.doesNotMatch(panel.textContent,/undefined|NaN|Live ETA/);
      count++;
    }
  }
  assert.equal(count,43);
  const live = new Date(Date.now()+300000).toISOString();
  const calls=[];
  context.fetch = async url=>{
    calls.push(url);
    return {ok:true,json:async()=>({data:[{ETA:url.endsWith('outbound')?live:'bad'}]}),
      text:async()=>`"['08:23']","['09:45']"`};
  };
  await ev('selectedFerryRoute=ferryRoutesCache[0];fetchFerryEta()');
  assert.match(view.children[0].textContent,/Live ETA/);
  assert.match(view.children[1].textContent,/08:23/);
  assert.equal(calls.length,3);
  const pending=[];
  context.fetch=()=>new Promise(resolve=>pending.push(resolve));
  const old=ev('fetchFerryEta()');
  context.fetch=async()=>({ok:true,json:async()=>({data:[{eta:live}]})});
  await ev('fetchFerryEta()');
  pending.forEach(resolve=>resolve({ok:false}));
  await old;
  assert.ok(view.children.every(p=>p.textContent.includes('Live ETA')));
  const tramElement=ev('tramEl');
  Element.prototype.setAttribute=function(k,v){this.attrs[k]=v};
  for(const west of [false,true]){
    context.setTramDirection(west);
    for(let i=0;i<6;i++){
      tramElement('route').value=String(i);
      context.renderTramRoute();
      for(const name of ['map','schedule','stop']){
        assert.doesNotMatch(tramElement(name).innerHTML,/undefined|NaN/);
      }
      const codes=ev('tramCodes(tramRoutes['+i+'],'+west+')');
      assert.ok(codes.length>10 && codes.every(c=>ev('!!tramNames["'+c+'"]')));
    }
  }
  assert.match(ev('tramTimetable(tramRoutes[2],true)'),/19:30/);
  assert.match(ev('tramTimetable(tramRoutes[1],false)'),/00:00 \(\+1\)/);
  tramElement('route').value='0';
  context.renderTramRoute();
  const tramStop=tramElement('stop'), result=tramElement('result');
  tramStop.value='76W';
  const tramData={success:true,data:{direction:'westbound',current_station:'76W',etas:[{destination:'Kennedy Town',arriving_in:0},{destination:'Test',arriving_in:-1}]}};
  assert.equal(context.parseTramEtas(tramData,'76W','eastbound').length,0);
  assert.equal(context.parseTramEtas(tramData,'74W','westbound').length,0);
  context.fetch=async url=>({ok:url.endsWith('/76W/westbound'),json:async()=>tramData});
  await context.fetchTramEta();
  assert.match(result.innerHTML,/Arriving/);
  assert.doesNotMatch(result.innerHTML,/Test/);
  let resolveTram;
  context.fetch=()=>new Promise(resolve=>resolveTram=resolve);
  const pendingTram=context.fetchTramEta();
  tramStop.value='74W';
  context.fetch=async()=>{throw Error('offline')};
  await context.fetchTramEta();
  resolveTram({ok:true,json:async()=>tramData});
  await pendingTram;
  assert.match(result.textContent,/unavailable for 74W/);
  assert.match(tramElement('schedule').innerHTML,/07:00/);
  console.log('PASS: 12 tram directions, stops, schedules, live ETA, stale response and offline fallback');
  context.setTimeout=fn=>setTimeout(fn,5);
  context.fetch=(_,opts)=>new Promise((resolve,reject)=>opts.signal.addEventListener('abort',()=>reject(Error('timeout'))));
  await ev('fetchFerryEta()');
  assert.ok(view.children.every(p=>p.textContent.includes('Scheduled departures')));
  console.log('PASS: 43 offline schedules, mixed live/CSV, stale data, midnight, overlapping refreshes and timeout');
  console.log('PASS: region-specific GMB routes, multiple variations, ETA object and array parsing, disabled ETA, 2 ferry operators, underway/empty ferry ETAs');
})().catch(e=>{console.error(e);process.exit(1)});
