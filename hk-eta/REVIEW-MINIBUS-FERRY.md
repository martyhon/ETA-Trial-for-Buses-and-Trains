# Minibus and Ferry API Review — 13 December 2026

## Green Minibus
- Preserve route codes by region, as required by the official TD GMB API.
- Resolve all route variants and directions, rather than silently using the first returned route.
- Use the canonical route ID + route sequence + stop sequence for ETA requests.
- Parse object and array response variants and display provider outage messages.
- Keep saved favorites compatible with old numeric route IDs, while storing the human-readable route code and region in newly added favorites.

## Ferry
- HKKF: 4 route pairs with live ETA and schedule fallback.
- Sun Ferry: official JSON ETA API with the 16 documented direction codes, grouped into 8 route pairs.
- Fortune Ferry: official JSON ETA API with 18 documented direction codes and Water Taxi code, grouped into 10 user selections.
- Star Ferry: static service guide only (no independently verified public live ETA feed).
- The Sun Ferry and Fortune Ferry feeds report arrivals of *underway vessels*, not next departures. CORS/access and operator availability must be validated on a real browser. A source URL is offered if the browser cannot fetch the feed.
- HKKF timetables use Hong Kong time. Sunday is detected in Hong Kong time; other Hong Kong public holidays still require manual choice of Sunday/PH list.

## Limits
- Public operator data is not a guarantee of continuous live service.
- This QA pass validates the documented schema and deterministic logic; external API availability and browser CORS must still be tested from the deployed GitHub Pages origin.

References: Transport Department GMB ETA API v1.1; HKKF API specification v1.2; Sun Ferry ETA API v1.0; Fortune Ferry/Water Taxi ETA API v2.0.
