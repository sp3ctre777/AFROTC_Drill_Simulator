# V4.0 Alpha 1 — Architectural Foundation

Internal development on `v4.0-alpha1`, based on unchanged public V3.67 (e37770d). Not a release candidate. No drill execution has been certified.

## Architecture
- `index.html` retains the original markup; ordered external CSS layers preserve the original cascade. Existing canvas/menu art and legacy movement are extracted into named script files; no artwork replaced. Browser verification of visual parity is pending.
- `engine/legacy-flight.js` remains the adapter for existing ten-person simulation. `engine/foundation.js` defines logical timing, roster, footprint, camera and assembly contracts; `data/commands.js` is the 23-entry registry.
- `ui/command-input.js` adds two-part desktop delivery and mobile single-tap queuing; 150 ms heel-strike grace and 400 ms stationary gap are gameplay settings, not DAF tolerances. Timing of individual animations still requires review. Existing Rear 2/3 and direct column assembly are legacy behaviors, not certified.
- `engine/session-store.js`, `ui/session.js` locally save the last stable state and present Continue/New on next entry, remembering the last choice. Switching modules and backgrounding stops the march clock. In-progress animation transactions are not serialized; CSS transitions may finish while hidden. No cloud or account. Save data is browser-local.
- Detail-only positioning drift is bounded to 2.8 nominal inches per axis, with increased probability on flanks; COVER uses existing correction logic. This is gameplay tuning, not a standard. Verify corrections and clearance against DAF requirements before beta.
- Fallen-out CC point-click uses a paved prototype square, direct-path collision check, and elapsed display; marching zoom scales the canvas without changing HUD size. No actual McKeldin Mall map, rest-area classification, pathfinding or camera follow across map yet.
- `engine/foundation.js` includes sampled footprint/swept clearance and boundary-response contract. It is NOT a continuous collision solver or connected to a terrain map. GB-first assembly is a phased contract, NOT implemented physical procedure. Do not use it as a substitute for accurate assembly.
- The current menu sprites remain the existing embedded artwork in `assets/menu-scene.js`; new directional personnel rigs are not yet integrated.
- The Cadence Trainer pulls its active five entries from the registry. Quick Fire, GB Trainer and Guide retain existing provisional content and require further migration.

## DAF reference and release gate
Primary: DAFPAM 34-1203, Drill and Ceremonies, 13 Sep 2022: https://static.e-publishing.af.mil/production/1/af_a1/publication/dafpam34-1203/dafpam34-1203.pdf .
Sections 2.4 and 3.9 describe command cadence; 3.3 covers rests; 3.4 facings; 3.7 arms; 3.10–3.12 quick time/halt/mark time; 3.16–3.17 rear and flanks; 4.2–4.4 guide, assembly, alignment; 4.11 column movements. See each registry record for its section and known gap.
- DAF line formation establishes guide relative to flight sergeant then aligns the element leaders and remaining personnel; direct column fall-in is not established by that section.
- AFROTC Det 025 Training Manual, pp. 32 and 45–47 (https://afrotc.asu.edu/sites/g/files/litvpz561/files/det_025_training_manual_1.2.pdf), describes local guide/GB adaptation and guidon handling. It is not authority for Det 330. Current applicable AFROTC guidance and Det 330-specific CC/GB procedures must be supplied or verified before certification.
- Every record has `certified:false`. Five approved entries (Dress Right, Ready Front, To the Rear, Column Right and Column Left) remain explicitly planned, not executable. Legacy movement and guides are prototype demonstrations; do not advertise doctrinal accuracy. The source-reviewed registry is not certification.
- Beta gate: verify every applicable count, footfall, posture, interval, distance, path and role against governing references; add specific tests; test UI/animations on real browsers and devices; obtain local review. Keep gameplay safeguards separate from doctrine.

## Regression tests
Run `node --test tests/*.test.cjs` (Node 18+); no package install required. Tests cover reference metadata, basic timing, footprint contract, local storage roundtrip, roster and legacy state-transition smoke tests with mocked rendering, and script syntax/dependencies. They do not certify drill or replace browser testing. Headless Chromium launch could not run in the development environment because its executable was missing. No browser gameplay or mobile visual validation performed.

## Next integration tasks
1. Verified GB-first physical assembly, actual CC post geometry, stationary poses, precise counts and transitions.
2. Map/navmesh (paved-only), continuous clearance, warning/mark-time integration, rest zones and dynamic camera, obstacle-aware reassembly.
3. Finish the five missing commands and validate all legacy commands; classify any Det 330-only variations.
4. Integrate approved personnel art, migrate remaining training modules, onboarding, Drill Knockout and beta feedback.
5. Browser/mobile regression, full session transaction persistence if needed, and release review.
