# Aswaq Project Portal (ASW0061)

Static monitoring portal for the Aswaq Development Project for Amlak (Engineer: Millet Engineering Bureau).
For information only. Not a notice, instruction, approval or determination under the Contract.

## How to update
- **Progress, news, site diary, registers:** edit `data/live.json` and commit. The site refreshes on the next page load.
- **Site photos:** add JPG/PNG files to `photos/` and list each in `data/live.json` under `photos` as `{"file":"photos/name.jpg","souq":"SAE","date":"2026-12-15","caption":"..."}`.
- **Site video:** put the video at `vid/site.mp4` (keep it under 50 MB).
- **Programme (new baseline or update):** the activity list is inside `portal.js`; regenerate it from the new programme.

Leave confidential material off this site: risk register, early warnings, BOQ rates, variations, claims and payment data.
