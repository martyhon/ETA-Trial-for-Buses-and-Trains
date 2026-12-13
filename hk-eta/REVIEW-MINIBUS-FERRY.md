# Minibus and Ferry API Review — 13 December 2026

## Green Minibus
- Preserve route codes by region, as required by the official TD GMB API.
- Resolve all route variants and directions, rather than silently using the first returned route.
- Use the canonical route ID + route sequence + stop sequence for ETA requests.
- Parse object and array response variants and display provider outage messages.
- Keep saved favorites compatible with old numeric route IDs, while storing the human-readable route code and region in newly added favorites.

## Ferry

Each direction independently checks the operator for an arrival on selection, tab return and refresh. The request times out after seven seconds. Empty, invalid, expired or inaccessible results show published departures in HKT. The HKKF CSV can replace its local table when both day groups parse. Star Ferry displays service intervals. Water Taxi covers the daily loop only.

The bundled schedules reflect the Transport Department tables checked on 13 December 2026. Use PH rows on public holidays. Refresh the ferryTables constant and Star Ferry intervals when services change. The 26 October inter-island adjustments remain in the snapshot until reviewed. Check operator notices for temporary changes.

- [Transport Department service tables](https://www.td.gov.hk/en/transport_in_hong_kong/public_transport/ferries/service_details/)
- [Inter-island changes](https://www.td.gov.hk/en/traffic_notices/index_id_89259.html)
- [HKKF API](https://www.hkkfeta.com/datagovhk/HKKF_ETA_API_Specification.pdf)
- [Sun Ferry](https://data.gov.hk/en-data/dataset/sunferry-eta-eta)
- [Fortune Ferry](https://data.gov.hk/en-data/dataset/ff-fortune-schedule2)

Run node tests/check_transport_api_mock.cjs and python tests/check_static.py. Mocked tests cover rendering and failures. Check live access separately from the deployed site.
