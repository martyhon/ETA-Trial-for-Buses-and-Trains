# Changelog

## Unreleased · Tram update

- Added direction-specific maps, boarding stops and first/last departures for all six tram routes.
- Check arrivals for a selected stop, with terminal schedules available if requests fail or return no estimates.
- Added a direct Tram link and updated the app cache to v8.

## [1.0.0](https://github.com/martyhon/ETA-Trial-for-Buses-and-Trains/releases/tag/v1.0.0) · 13 December 2026

### Added

- Bundled departure tables for 43 ferry selections and directions across HKKF, Sun Ferry, Fortune Ferry and the Water Taxi daily loop.
- Star Ferry service intervals by direction and day.
- Regression tests for empty feeds, timeouts, midnight rollover and overlapping refreshes.

### Fixed

- Each ferry direction displays its own live arrival or scheduled departures. A slow return feed no longer holds up the outbound result.
- Invalid or expired estimates and failed requests fall back to the timetable. Requests time out after seven seconds.
- Older responses can no longer overwrite a newer ferry selection or refresh.

### Updated

- The app cache changed from v6 to v7.
- The [bundled schedules](hk-eta/REVIEW-MINIBUS-FERRY.md) include the inter-island adjustments effective 26 October 2026.

### Verification

The static checks and simulated transport tests passed. Operator availability and browser access can vary.

[Download the tested app ZIP](https://github.com/martyhon/ETA-Trial-for-Buses-and-Trains/releases/download/v1.0.0/HK-ETA-Ferry-Fix.zip)
