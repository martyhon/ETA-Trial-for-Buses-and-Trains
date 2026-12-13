# HK Transport ETA

A static web app for live estimated arrival times on Hong Kong public transport. It talks to official open-data feeds in the browser. There is no backend and no API key.

## What it covers

- **MTR** next train for all heavy-rail lines, including interchange search. Yau Tong is on both Kwun Tong and Tseung Kwan O.
- **Buses**: KMB / LWB, Citybus, NLB, and MTR Bus. Search a route, pick a stop, then read the ETA.
- **Green minibuses** from the Transport Department feed, including region-specific route codes, service variations, stops and official stop-by-stop ETAs.
- **Light Rail** live arrivals by route or stop search.
- **Tram**: Six tram routes in both directions with [official maps](https://www.hktramways.com/en/interactive-map) and [first and last departures](https://www.hktramways.com/en/schedules-fares). Stop arrivals use the [independently documented endpoint](https://github.com/ByteLandTechnology/hktramways-openapi) on demand. Availability and browser access can vary. Stop codes reference the operator maps and [stop list](https://zh.wikipedia.org/wiki/香港電車車站列表).
- **Ferries**: Hong Kong & Kowloon Ferry (HKKF) live vessel ETA and timetable; Sun Ferry and Fortune Ferry / Water Taxi documented live underway-vessel ETA feeds. All three operators have bundled departure timetables for missing ETAs. Star Ferry shows frequency tables. See REVIEW-MINIBUS-FERRY.md for schedule dates and limitations. Operator browser access/CORS and service availability may vary.
- **Stops**: search a KMB / LWB stop by name and see every route due there.
- **Favorites** stored in `localStorage` on this browser.

The KMB, LWB, and Citybus public feeds return arrival times and remarks. They do not return fleet numbers. MTR Bus does.

## Run it

Live data needs a web server (or a GitHub Pages deployment). Opening `index.html` as a file will not register the service worker, and some feeds reject that origin.

```bash
# macOS / Linux
./serve.sh

# or, from this folder
python3 -m http.server 8080
```

On Windows, double-click `start-server.bat` or run `serve.ps1`. Then open http://localhost:8080.

## Put it on GitHub Pages

1. Push this folder to a public repository.
2. In the repo, open **Settings → Pages**.
3. Deploy from the `main` branch, folder `/` (root).
4. The site will be at `https://<user>.github.io/<repo>/`.

When hosting inside another repository, upload this entire app to a subfolder (for example `hk-eta/`). It will then be available under `https://<user>.github.io/<repo>/hk-eta/`, provided GitHub Pages is enabled for the hosting repository.

To wrap the hosted site as an Android app, see [ANDROID-APK.md](./ANDROID-APK.md).

## Data sources

| Mode | Feed |
| --- | --- |
| MTR next train | https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php |
| KMB / LWB | https://data.etabus.gov.hk |
| Citybus | https://rt.data.gov.hk/v2/transport/citybus |
| NLB | https://rt.data.gov.hk/v2/transport/nlb |
| MTR Bus | https://rt.data.gov.hk/v1/transport/mtr/bus/getSchedule |
| Green minibus | https://data.etagmb.gov.hk |
| Light Rail | https://rt.data.gov.hk/v1/transport/mtr/lrt/getSchedule |
| HKKF | https://www.hkkfeta.com/opendata |
| Sun Ferry | https://www.sunferry.com.hk/eta/?route={route_code} |
| Fortune Ferry / Water Taxi | https://www.hongkongwatertaxi.com.hk/eta/?route={route_code} |

The Tuen Ma Line open feed often returns an empty schedule even when the call succeeds. The app says so instead of showing a blank success.

## Notes

- Bus and minibus ETAs update about once a minute. MTR next-train data is closer to every 10 seconds. The in-app live refresh polls every 30 seconds.
- Overnight and end-of-service stops return no ETA. That is normal.
- Favorites live only in this browser. Clearing site data removes them.
- This project is not affiliated with the HKSAR Government, MTR, KMB, Citybus, NLB, or the ferry operators. For a journey that matters, check [HKeMobility](https://www.hkemobility.gov.hk/) or the operator app.

## License

App code is [MIT](./LICENSE). The timetable and ETA data belong to the Hong Kong SAR Government and the operators that publish it.

## Offline and deployment limitations

- Live ETA requests always require an internet connection and are never cached.
- The app shell is cached for offline use after a successful online visit. Tailwind CSS, Font Awesome and Google Fonts are loaded from CDNs; their offline availability depends on having downloaded those resources at least once.
- Public API availability, CORS policies and operator data formats can change.
- This is a client-side application; it does not hide API keys or provide a server-side proxy.

## Verification

Run `python3 tests/check_static.py` from the app folder to check required assets and the web manifest. For the JavaScript syntax check, run `node --check sw.js` and inspect the inline script in a browser.

### Limitations of minibus and ferry data

- GMB route numbers recur across regions and may also have service variations. Region and route ID are retained in route selections.
- Sun Ferry and Fortune Ferry feeds describe ferries already underway, not future departures. An empty response is **not** a canceled service or the next departure.
- HKKF timetable data is scheduled and should not be confused with a live vessel ETA. Sunday uses the Sunday/PH schedule, but the app does not automatically detect all Hong Kong public holidays.
- The operator APIs may reject cross-origin access or be unavailable, particularly on mobile networks; a direct official-data link is displayed in the app when possible.
- `tests/check_transport_api_mock.cjs` exercises route deduplication, route variation handling, schema parsing, and operator-ETA rendering with deterministic mock data. These are not live production feed tests.
