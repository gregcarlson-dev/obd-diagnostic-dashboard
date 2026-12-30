# Changelog — OBD-II Diagnostic Dashboard

All seven builds were made in December 2026 and published to GitHub on December 29, 2026. Each entry states its original build date; nothing here is backdated. Patch notes are written from the actual build records for each version.

## v9.0 — 2026-12-30

- **Ask a mechanic:** ask about any code, noise or repair. Online, a free AI mechanic sees your car, codes and live readings (10 questions a day). Offline, answers come instantly from the built-in code library: what the code means, what to check first, part prices and typical shop cost.
- **Works offline:** after the first visit the whole dashboard loads with no signal.

## Version 8.3
*December 29, 2026*

- **Real light mode.** The toggle used to leave dark panels with dark text, so some labels couldn't be read. Light mode now has its own full palette, including the warning banner, Clear Codes button, tags and gauges. Every visible label passed a contrast check on all four tabs.
- **Remembers your choice.** Dark is the default, and switching to light sticks the next time you open it in that browser.

## Version 8.2
*December 29, 2026*

**Parts guide rebuilt for people who aren't mechanics.** For each trouble code the dashboard now says:
- **What to buy, in plain English:** the part's name, what it does, and where it sits on the engine.
- **What to try first:** the cheap fix that often clears the code, like MAF cleaner, a gas cap or an oil change, with a how-to video.
- **How hard it is:** DIY difficulty, typical time and tools, plus the typical price of the part alone.
- **Trusted brands:** the brands mechanics usually recommend, which replaces a generic "best quality" web search.
- **Links that land on real listings:** price comparison across stores, Amazon listings and a how-to video, all for your car and that exact part. The old RockAuto link opened an empty part-number form.
- **Asks for your car once.** It fills in from the VIN lookup automatically.
- **What to say at the parts counter**, so they can look up the exact fit.
- For codes with no clear part, it says **"Don't buy parts yet"** and recommends a diagnosis first.

## Version 8.1
*December 29, 2026*

- **Print / Save as PDF:** the diagnostic report prints as a clean page with a title and date, ready to hand to a mechanic.
- **Share:** on phones that support it, one tap sends the report to email, text or any app.

## Version 8 — December 29, 2026

### Fixed (found with a simulated ELM327 adapter)
- Live data did not parse with the adapter setting the app uses (spaces off). It does now.
- Trouble codes from CAN-bus cars are read correctly, including replies split over several frames.
- Freeze-frame values skip the frame-number byte.
- Commands are queued, so a scan no longer collides with live polling.

### New
- Pending (mode 07) and permanent (mode 0A) trouble codes
- VIN decode and recall campaigns from NHTSA (live government data; needs internet)
- 0-60 speed test with a simulate button
- Four tabs (Scan, Live, Report, Help) and a new dark interface
- Removed the internal competitor comparison from the customer screens

### How it was tested
Headless Chromium at phone and desktop sizes, plus a fake adapter replaying OBD-II replies.
Not yet tested on a real car. The VIN and recall lookup has not been run against the live service.

### Limits
Generic engine and emissions codes only. ABS, airbag and transmission-module codes need brand-specific tools.

Designed and directed by Greg Carlson; built with AI agents.

## Version 7 — December 28, 2026
*Original build: December 28, 2026 · Published to GitHub: December 29, 2026*

- Added a "Why This Wins" section: an honest head-to-head comparison against FORScan and OBD Auto Doctor (~$20/yr), covering where this dashboard wins (plain-English explanations, one-tap mechanic report, read-only safety for first-timers) and the verdict to move forward despite the low-cost competition — low public awareness of the category is the market opening.

## Version 6 — December 27, 2026
*Original build: December 27, 2026 · Published to GitHub: December 29, 2026*

- Implemented Zach Mendoza's suggestions (Phase 1): parts links under each repair estimate (RockAuto / AutoZone / "Read reviews"), pre-filled with the part and vehicle, with live-at-the-store pricing and an FTC disclosure line.
- Added a Quote Request block to the report so a customer can send their repair info to shops for quotes.

## Version 5 — December 27, 2026
*Original build: December 27, 2026 · Published to GitHub: December 29, 2026*

- Removed the email/mailto shortcut (it led to a broken page).
- Added a "Your Details — for the Mechanic" panel: customer information, vehicle information, and health status, automatically written into the report.
- Added rough repair cost estimates based on industry-standard ranges.

## Version 4 — December 27, 2026
*Original build: December 27, 2026 · Published to GitHub: December 29, 2026*

- Added view presets — Brief, Standard, and Expanded — so the gauge layout can be dense or roomy without anything feeling crammed.

## Version 3 — December 27, 2026
*Original build: December 27, 2026 · Published to GitHub: December 29, 2026*

- Professional sweep gauges that shift color as values ramp up, including an RPM redline.
- Dark mode and light mode.
- Report sharing options: download or copy the log/report, plus an email-client shortcut to draft a message to your mechanic, and fields for entering your and your mechanic's details near the report.

## Version 2 — December 26, 2026
*Original build: December 26, 2026 · Published to GitHub: December 29, 2026*

- Consumer-friendly pass: sleek, modern pill menu, a brief optional tour of the app, and info (ⓘ) modals explaining features and terms in plain language.

## Version 1 — December 26, 2026
*Original build: December 26, 2026 · Published to GitHub: December 29, 2026*

- First build: a web application that connects to a car through a USB OBD adapter and runs through the browser or locally on a Windows or Mac computer — live data, trouble codes, and a plain-English interpretation panel with a labelled simulation demo.
