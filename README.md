# London, 22–28 December

Daily plan for the family trip, with a street map and walking routes.

- `index.html` – the page. Uses Apple Maps (MapKit JS) with Apple walking routes when `config.js` has a token, otherwise OpenStreetMap.
- `config.js` – the MapKit JS token.
- `plan.js` – the plan itself: places (`P`) and days (`D`). Edit this to change the plan.
  The family sheet's version of each day is in `SHEET`, lower down in the same file; the switch at the top of the page changes between the two.
