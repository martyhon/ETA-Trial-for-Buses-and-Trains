# HK Transport ETA

Check Hong Kong bus, minibus, MTR, Light Rail and ferry arrivals in your browser. Save favourite stops on your device for quicker access.

[Open HK ETA](https://martyhon.github.io/ETA-Trial-for-Buses-and-Trains/hk-eta/) · [Tram map and times](https://martyhon.github.io/ETA-Trial-for-Buses-and-Trains/hk-eta/#tram) · [Download v1.0.0](https://github.com/martyhon/ETA-Trial-for-Buses-and-Trains/releases/download/v1.0.0/HK-ETA-Ferry-Fix.zip) · [Release notes](https://github.com/martyhon/ETA-Trial-for-Buses-and-Trains/releases/tag/v1.0.0) · [Changelog](CHANGELOG.md)

## Tram map and arrivals · main branch

Choose a direction, route and boarding stop to check the next trams. If arrivals are unavailable, use the first and last terminal departures. This update is newer than the v1.0.0 ZIP.

## What changed in v1.0.0

**Ferry arrivals and timetables · 13 December 2026**

Each direction shows a live arrival when one is available. If a feed is empty, delayed or unavailable, the app shows scheduled departures in Hong Kong time. You can see a live arrival in one direction and a timetable in the other.

| Service | What you’ll see |
| --- | --- |
| HKKF, Sun Ferry, Fortune Ferry and Water Taxi daily loop | Live vessel arrival or scheduled departures |
| Star Ferry | Service intervals by direction and day |
| MTR, Light Rail, buses and green minibuses | Arrival estimates where operator feeds are available |
| Tram | Route map, stop ETA check and terminal departures |

A live ferry ETA tells you when a vessel is expected to arrive. The timetable lists when it is scheduled to leave. Use the **PH** row on public holidays. Bundled times reflect the 13 December 2026 snapshot. Check [Transport Department notices and schedules](https://www.td.gov.hk/en/transport_in_hong_kong/public_transport/ferries/service_details/) for changes.

## Run locally

1. Extract the [app ZIP](https://github.com/martyhon/ETA-Trial-for-Buses-and-Trains/releases/download/v1.0.0/HK-ETA-Ferry-Fix.zip) or open the [hk-eta folder](hk-eta/) in a checkout of the main branch.
2. In the folder containing `index.html`, run `python -m http.server 8080` on Windows or `python3 -m http.server 8080` on macOS or Linux.
3. Open [localhost:8080](http://localhost:8080). Live feeds require an internet connection.

The downloadable app is **HK-ETA-Ferry-Fix.zip**. GitHub’s automatic v1.0.0 source archives point to the earlier commit used when the release was published.

[App guide](hk-eta/README.md) · [Deployment](hk-eta/DEPLOY.md) · [Ferry data sources](hk-eta/REVIEW-MINIBUS-FERRY.md) · [Security](SECURITY.md) · [License](LICENSE)
