# Aswaq Project Portal (ASW0061)

Static monitoring portal for the Aswaq Development Project for Amlak (Engineer: Millet Engineering Bureau).
For information only. Not a notice, instruction, approval or determination under the Contract.

## How to update
- **Progress, news, site diary, registers:** edit `data/live.json` and commit. The site refreshes on the next page load.
- **Site photos:** add JPG/PNG files to `photos/` and list each in `data/live.json` under `photos` as `{"file":"photos/name.jpg","souq":"SAE","date":"2026-12-15","caption":"..."}`.
- **Site video:** put the video at `vid/site.mp4` (keep it under 50 MB).
- **Site office page:** in `data/live.json`, under `siteOffice`:
  - `log`: `{"date":"2027-01-03","role":"permits-engineer","task":"Checked wayleave status for SJR","status":"Done"}`. `status` is In progress, Needs decision or Done. `role` is an id from `siteoffice.js`.
  - `queries` (to the design team): `{"no":"DQ-001","date":"2027-01-03","by":"re-civil","discipline":"Structural","drawing":"S-101 R0","query":"...","status":"Open"}`.
  - The rest of the page is read from the registers, so it updates with them.
- **On the walls:** `office3d/wall/` holds the souq renders (Employer's 3D perspective of 13-Dec-2026) and the logos. The whiteboard is written from the action tracker, the permits and the programme, plus open `log` entries. Replace a picture by keeping its file name.
- **3D site office:** `office3d/` holds the room (Three.js included, MIT licence). People are at work when their role has open items in the registers; a `log` entry with status In progress or Needs decision takes priority.
- **Programme (new baseline or update):** the activity list is inside `portal.js`; regenerate it from the new programme.

Leave confidential material off this site: risk register, early warnings, BOQ rates, variations, claims and payment data.
