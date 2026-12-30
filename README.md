# OBD-II Diagnostic Dashboard

A browser-based car diagnostic tool. Plug a USB ELM327 adapter into your computer, open the page in Chrome or Edge, and the dashboard talks to your car over the **Web Serial API** — no app to install, and it works offline once loaded.

<p><img src="screenshots/v8-scan.png" width="250" alt="Scan tab"> <img src="screenshots/v8-live.png" width="250" alt="Live gauges"> <img src="screenshots/v8-report.png" width="250" alt="Report tab"></p>

## What it does

- **Live gauges** — professional sweep dials with color ramping (RPM redline included), in dark or light mode, with Brief / Standard / Expanded view presets
- **Trouble codes in plain English** — reads diagnostic trouble codes (Mode 03) and freeze-frame data (Mode 02) and explains what each code means, with likely causes ranked
- **Rough repair estimates** — ballpark cost ranges for common repairs (labelled as ballparks, not quotes)
- **Plain-English parts guide** — for each code: what to buy, where it is, what to try first, DIY difficulty, typical part price, trusted brands, and links that land on real listings and how-to videos for your car
- **Quote request** — the report includes a Quote Request block to send to local shops
- **Mechanic-ready report** — your details, vehicle information, and health status written into a clean report you can copy, download, print to PDF, or share from your phone
- **Simulation mode** — a clearly labelled demo mode so you can explore the whole tool with no car attached
- **Pending and permanent codes** (modes 07 and 0A)
- **VIN decode and recall lookup** using NHTSA public data
- **0-60 speed test** with a simulate button
- **Read-only by design** — diagnostics only. No ECU writing, no reflashing, no emissions tampering, ever. Clearing codes (Mode 04) sits behind an explicit confirmation

## Status — read this first

**Version 8.3.** Protocol handling is tested against a simulated ELM327 adapter. A first test on a real vehicle is still pending. Coverage is standardized OBD-II (engine and emissions); manufacturer-specific modules are a roadmap item.

## Files

- `index.html` — the complete tool in one self-contained file (open it in Chrome/Edge)
- `CHANGELOG.md` — the full version history with patch notes for every build

## Version history

Eight versions, each with patch notes in [CHANGELOG.md](CHANGELOG.md). Version 8 fixes live-data and trouble-code parsing, adds recalls and a speed test, and redesigns the interface.

*Designed and directed by Greg Carlson; built with AI agents.*
