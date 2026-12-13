# Field Map

An offline map and grid tool for the field. It converts between MGRS, UTM and
latitude/longitude, measures distance and bearing, saves waypoints and routes,
and shows sun and moon times. It runs in any modern browser, including on a
phone, and keeps working with no signal once it has been opened.

**Open it:** https://firealarm.github.io/Field-map/

## Features

### Map
- Topographic map of the United States with contour lines, trails, streams,
  roads and place names
- Shaded relief (hills and mountains) for the whole world
- Satellite imagery of the United States
- Coastlines and country borders that work fully offline, worldwide
- MGRS / UTM grid lines with 100 km square letters, or a latitude/longitude grid
- Crosshair readout of the map center in MGRS, UTM, decimal degrees,
  degrees-minutes-seconds or degrees with decimal minutes (tap to switch)
- Tap any spot for its coordinates in every format, the country, grid
  convergence, and distance and bearing from you
- Live GPS position with an accuracy circle
- Measure tool for multi-leg distances
- Scale bar in metric, imperial or nautical units

### Converter
- Paste coordinates in any common format and get every other format
- Distance and bearing between two points (true, magnetic and grid, plus back bearing)
- Project a point from a start position, bearing and distance

### Waypoints and routes
- Save waypoints from the map, from GPS or by typing coordinates
- Distance and bearing to each waypoint from your position
- Routes with leg-by-leg distances and bearings
- GPX import and export (waypoints, routes and tracks) to share with GPS units
  and other mapping apps

### Sun and moon
- Sunrise, sunset, solar noon and day length
- Civil, nautical and astronomical twilight
- Day/night bar for the whole day
- Current sun height and direction
- Moon phase, percent lit, moonrise and moonset

### Settings
- Night, day and red-light themes (red keeps your night vision)
- Coordinate format and MGRS precision (1 m, 10 m or 100 m)
- Metric, imperial or nautical units
- Degrees or NATO mils
- Magnetic declination for magnetic bearings
- Save the map area on screen for offline use

## Using it offline

Open the site once while you have signal. On iPhone, tap **Share → Add to Home
Screen**; on Android, use **Install app** from the browser menu. The app and the
world outline are stored on the device. Map tiles you look at are saved
automatically. Before you go somewhere with no signal, move the map to that area
and press **Settings → Save the area on screen**.

## Accuracy

Coordinate conversions use the standard WGS 84 formulas and are accurate to well
under a metre. Distances and bearings are calculated on the WGS 84 ellipsoid.
Moon times are accurate to a few minutes. Your position is only as accurate as
your device's GPS. Carry a paper map and compass as a backup.

## Privacy

Waypoints and settings stay on your device (browser localStorage). Nothing is
uploaded. Map tiles are downloaded straight from the public map servers.

## Map data

All map data is public domain:
- Topographic, shaded relief and satellite tiles from the U.S. Geological Survey
  National Map
- Coastlines and borders from Natural Earth

## Files

- `web/index.html`: the whole app in one file
- `web/data/countries-50m.json`: world coastlines and borders
- `web/sw.js`: offline support
- `index.html`: forwards the main GitHub Pages address to `web/`

## Reporting problems

Open an issue on GitHub with what you did, what you expected, and what happened.
For a wrong coordinate, include the input and the output you got.

## License

MIT, see `LICENSE`.
