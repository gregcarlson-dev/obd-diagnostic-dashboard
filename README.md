# OBD-II Diagnostic Dashboard

A browser-based car diagnostic tool. Plug a USB ELM327 adapter into your computer, open the page in Chrome or Edge, and the dashboard talks to your car over the **Web Serial API** — no app to install, and it works offline once loaded.

**Live demo:** https://muse.ai/s/obd-ii-ai-diagnostic-dashboard-do7trxuxvm2f5/ajnaKmgrRS5uQ24IIdUwBQuKzrO-Ra-guBn02zX86CI

## What it does

- **Live gauges** — professional sweep dials with color ramping (RPM redline included), in dark or light mode, with Brief / Standard / Expanded view presets
- **Trouble codes in plain English** — reads diagnostic trouble codes (Mode 03) and freeze-frame data (Mode 02) and explains what each code means, with likely causes ranked
- **Rough repair estimates** — ballpark cost ranges for common repairs (labelled as ballparks, not quotes)
- **Parts links and a quote request** — each estimate links to parts searches and reviews, and the report includes a Quote Request block to send to local shops
- **Mechanic-ready report** — your details, vehicle information, and health status written into a clean report you can copy or download
- **Simulation mode** — a clearly labelled demo mode so you can explore the whole tool with no car attached
- **Read-only by design** — diagnostics only. No ECU writing, no reflashing, no emissions tampering, ever. Clearing codes (Mode 04) sits behind an explicit confirmation

## Status — read this first

**Simulation-verified; first real-car test pending.** The dashboard has been verified in simulation mode. Its first test on a real vehicle — a 2014 Honda Odyssey, using a USB ELM327 "v1.5" clone adapter — is still pending, so live-hardware behavior is not yet proven. Coverage is standardized OBD-II (engine/emissions); manufacturer-specific data is a roadmap item, not a current claim.

## Files

- `index.html` — the complete tool in one self-contained file (open it in Chrome/Edge)
- `CHANGELOG.md` — the full version history with patch notes for every build

## Version history

Seven builds from December 26–28, 2026, each with patch notes in [CHANGELOG.md](CHANGELOG.md): first build → consumer-friendly UI pass → professional gauges → view presets → mechanic details + repair estimates → parts links + quote requests → competitive-positioning review.

*Designed and directed by Greg Carlson; built with AI agents.*
