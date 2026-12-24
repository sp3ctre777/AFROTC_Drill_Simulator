# AFROTC Drill Simulator
Interactive AFROTC drill training simulator

**Creator & Developer:** Galia, Emmanuel III

**Website:** [Launch the current simulator](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/)

## V4.0 Alpha 2 — training prototype

See [Alpha 2 progress and verification gates](docs/ALPHA2.md). Alpha 1 remains the preserved development baseline.

### Consolidated Alpha 2 review build

- Expandable home game modes, Phantom hover/tap, compact header weather, independent Flight and Commands overlays, and outlined HUD controls.
- Shared guide-only command cards; full guide and session details remain separately accessible. Fixed field sizing, dark document background and compact controls.
- Marching: 120 SPM, 24-inch nominal full steps; halt/mark time closure, flank timing, rear march half steps and full-count pivot, normal-column three-file turn/half-step prototype and COVER anchor rules.
- Sole procedural reference: DAFPAM 34-1203 (13 Sep 2022), §§3.10, 3.12, 3.16–3.17, 4.2.6, 4.4.2, 4.11.1–4.11.4. The square grid, merged GB/guide, final column alignment interpolation and commander routing are simulator conventions. Close interval and inverted column turns, exact individual footwork, GB/CC trajectory and collision clearance are not certified.
- Run `node --test tests/*.cjs` (29 tests). Desktop and 390×844 / 768×700 embedded browser viewport checks verified independent panels, header weather, compact controls and dark background. Physical touch devices and exact maneuver animation remain untested. Review branch only; no production publication.

### Drill Guide

- Fundamentals, Personnel, Formations and Commands with section indexes.
- DCID terminology and all four fixed ten-person formation diagrams with transparent pixel art.
- Searchable 22-command reference, text-only facing hover, and in-guide practice questions. Dress Right, DRESS is deferred from the guide.
- Uses DAFPAM 34-1203 (13 September 2022) as the instructional reference; combined GB/Guide, DC and inverted posts are explicitly simulator conventions.
- Existing Obsidian Blueprint header, Phantom navigation and simulator styling remain; guide styling is isolated from the simulator.
- Drill Guide shortcut beside the simulator command controls and a direct Back to simulator button; the active flight remains in memory while the guide is open.

### Alpha 1 foundation

The Alpha 1 architecture remains the foundation of Alpha 2. This is a training prototype, not a public beta or DAF-certified simulator. See [architecture and verification gates](docs/ALPHA1.md), [changelog](CHANGELOG.md), and the [command registry](data/commands.js). Run regression tests with `node --test tests/*.test.cjs`.

V3.67 is preserved verbatim in [versions/v3.67.html](versions/v3.67.html) and in the prior main commit history. Golden V3.37 and all earlier archives remain unchanged.

## Version history — newest first

### V3.60–3.67 — public prototype baseline
- V3.60–3.63: expanded viewport, independent HUD and edge-mounted drawers, GB grid minimap.
- V3.64–3.65: sequential guide facing and relocation refinements.
- V3.66: world-coordinate marching and flank scheduling.
- V3.67: mobile HUD, touch controls, reference and training layouts.
- Procedural and physical device validation remain pending.


Major releases retain a playable HTML snapshot. Minor fixes are grouped under their release milestone. Archived builds are not overwritten; unreleased work is not listed as shipped.

### Version 3.58 — Spectre Cadence Update (test build)
[Play archived V3.58](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.58.html)

#### Navigation — :SP3CTRE: HUD / Phantom
- Full-height angular glass sidebar, 300px planned desktop width, 22px backdrop blur and restrained ice-blue accents.
- Exo 2 Italic (400) branding with minimal steady bloom; Lexend Light navigation labels.
- Click-only protruding 44px handle; mouse-leave retraction after 350ms, outside click and Escape dismissal.
- Main Menu, Simulator, Quick Fire Drill, Cadence Trainer, Guidon Bearer Trainer, Drill Guide and Settings.
- Top navigation hidden on simulator and guide; original training handlers retained.
- Responsive sizing, keyboard focus handling and reduced-motion support; live browser and touch testing pending.
- Replaces the earlier Micro edge-hover navigation in the current test build; archived builds unchanged.

#### Cadence gameplay
- Five two-part commands with preparatory and execution taps.
- Alternating illuminated feet at 120 SPM.
- Randomized rotation, automatic progression, streaks and retries.

#### Settings and customization
- Recruit, Cadet and Expert difficulty; optional timing enforcement.
- Anchored settings panel with integrated close button, blur and gameplay pause.
- Audio preference placeholder; no sound implemented.

#### Visual design
- Deep navy and near-black palette with ice-blue accents.
- Original cinematic menu artwork and existing movement logic retained.

#### Mobile accessibility
- Responsive layout, touch controls and larger navigation targets.
- Physical device and browser testing pending.

#### Development status
- Placeholder scoreboard: C/AwesomeSauce, 67; no online leaderboard.
- Timing uses the next same-foot strike as a provisional rule for the five commands.
- Remaining footfall rules, terminology update, advanced marching and new sprites deferred.
- V3.57 was a rejected menu experiment, retained as an archive but not active.

### Version 3.56 — Core Movement Overhaul (initial test build)
[Play archived V3.56](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.56.html)
- **Movement:** Dynamic commander facing, guidon destinations, Mark Time, halt timing and subtle drift/COVER.
- **Camera:** Conditional return after personnel transitions; marching alignment.
- **Evaluation:** Premature command rejection and on-demand command history.
- **Training:** Quick Fire, Cadence and Guidon Bearer quizzes.
- **Limitations:** Existing artwork, approximate footwork and alternate fall-in geometry; browser testing pending. Advanced marching deferred.

### Version 3.55 — Community Feedback
[Play archived V3.55](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.55.html)
- **Interface:** Added sixth Tactical Avionics menu button, Submit Feedback.
- **Feedback:** Opens the [Google feedback form](https://forms.gle/kpgqF8JxK7ZLvKek7) in a new tab.
- **Preserved:** Existing simulator mechanics, guide, menu artwork and Golden Version 3.37.

### Version 3.54 — Tactical Avionics
[Play archived V3.54](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/det330-v354-tactical-avionics.html)
- **Graphics:** Approved pre-sunrise Armory artwork, synchronized sprite-sheet marching at 120 steps/min, paved foreground and blue-purple ground shadows.
- **Interface:** Aviation-inspired title, numbered solid-blue cockpit navigation, foreground UI, creator credit and motto; logo temporarily removed.
- **Integration:** Existing Simulator and Guide routes, Settings animation toggle, About and Version History retained.
- **Preserved:** Drill mechanics and Golden Version 3.37.
- **Pending:** Live desktop/mobile visual testing and foot-sliding verification; environmental effects and Training Academy deferred.

### Version 3.53 — Main Menu Overhaul
[Play archived V3.53](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.53.html)
- **Main Menu:** Cinematic blue theme, illustrated Armory backdrop, animated ten-person column using simulator slots, corrected guidon arm, creator footer and responsive navigation.
- **Features:** Settings with background animation toggle, About and Version History dialogs; existing Simulator and Guide routes retained.
- **Preserved:** Simulation mechanics, Guide and Golden Version 3.37.
- **Pending:** Original DET 330 logo asset, architectural and drill accuracy verification, browser visual testing.
- **Roadmap:** Training Academy deferred.

### Version 3.51–3.52 — Formation Logic Correction
[Play archived V3.52](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.52.html)
- **v3.52:** Restored earlier guidon placement logic adapted to base layout; unconventional sequences remain unverified.
- **Facing:** Line/column classification derived from actual element alignment and heading, including repeated and mixed turns.
- **Personnel:** Fixed base slots during facing movements; heading-aware guidon placement and CC marching-post tracking.
- **Validation:** 8,748 programmatic geometry checks passed across six-command sequences from both starting formations.
- **Limitations:** Browser animation, edge spacing and nonstandard commander/guidon posts require visual and local drill validation.

### Version 3.50 — Page Routing
[Play archived V3.50](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.50.html)
- **Navigation:** Dedicated URLs for [Main Menu](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/#home), [Simulator](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/#simulator) and [Guide](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/#guide).
- **Refresh and history:** Selected page retained on refresh; browser back/forward and direct bookmarks supported.
- **Preserved:** Existing layouts, drill mechanics and Guide Practice navigation. Active simulation state is not saved on refresh.

### Version 3.49 — Mobile Optimization
[Play archived V3.49](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.49.html)
- **Responsive layout:** Stacked tablet/mobile panels and proportionally scaled mobile formation canvas.
- **Mobile controls:** Collapsible personnel and command references, larger touch targets and adaptive command input.
- **Guide:** Responsive tabs, cards and formation diagrams.
- **Preserved:** Desktop styling, personnel artwork and drill mechanics.

### Version 3.48 — Aesthetic Remark
[Play archived V3.48](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.48.html)

- **Simulator interface**
  - v3.48 — Matching Tactical Navy simulation panel, status tiles and controls.
  - v3.47 — Navy sidebar, color-coded personnel directory and raised command tiles.
  - v3.46–3.45 — White Personnel Key, formation grid and guide diagrams.
  - v3.44–3.40 — Cloud Silver outer background, navy navigation and refined steel-gray theme.
- **Guide**
  - v3.47 — Tactical Navy theme, icon tabs, side-by-side formations, expandable command cards and compact personnel directory.
  - Existing Command Structure tab, explanations and Practice buttons retained.
- **Preserved**
  - Golden personnel artwork, formations, animations, command behavior and original Main Menu.

### Version 3.37 — Golden Version
[Launch approved stable version](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/golden-v3.37.html) · [Backup branch](https://github.com/sp3ctre777/AFROTC_Drill_Simulator/tree/golden-v3.37)

- **Personnel and formations**
  - v3.37 — Unlabeled detail personnel for a cleaner live formation.
  - Ten-person roster: CC, GB, DC, three element leaders and four detail personnel.
  - Line and column formations, animated fall-in and randomized fall-out groups.
- **Movement and drill**
  - v3.33 — Faster CC movement to the rear two-thirds marching post.
  - Animated marching, arm swing, halt, facing movements, guidon repositioning, salutes and parade rest.
  - Attention, At Ease, Rest, Rear 2/3 and formation commands.
- **Camera and simulation**
  - Automatic camera alignment on initial march, manual Rotate View and return to line perspective.
  - Moving ground grid during marching; command input, status, feedback, history and reset controls.
- **Training reference**
  - v3.35–3.34 — Guide personnel artwork aligned with simulator; square formation diagrams.
  - v3.8 — Updated command descriptions, personnel roles and camera guidance.
  - Main Menu, Simulator and Guide, including command practice and accuracy notes.

Golden Version 3.37 is preserved separately from ongoing development.

### Version 3.25 — Marching Animation
[Play archived V3.25](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.25.html)
- **Marching:** Subtle synchronized shoulder rotation, alternating arm swing and shoulder-anchored sleeves (v3.24–3.25).
- **Parade rest:** Refined static silhouette and guidon left-arm pose (v3.20–3.23).

### Version 3.10 — Salute and Guide Refinement
[Play archived V3.10](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.10.html)
- **Artwork:** Tight diagonal salute and original torso artwork preserved (v3.9–3.10).
- **Guide:** Updated to match simulator behavior (v3.8).

### Version 3.0 — Articulated Salute
[Play archived V3.0](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v3.0.html)
- **Artwork:** Tapered articulated salute sleeves and flattened hand.

### Version 2.8 — Early Salute Refinement
[Play archived V2.8](https://sp3ctre777.github.io/AFROTC_Drill_Simulator/versions/v2.8.html)
- **Artwork:** Refined salute pose to match reference; earliest explicitly numbered build in the recovered index history.

## Experimental concepts

- Three-quarter camera view with cardinal-direction markers: preview only; not implemented in the simulator.


## V3.59 — Universal Appearance Overhaul (in progress)

### Phase 1 — Universal interface
- Added the Obsidian Blueprint background (32px grid, approximately 5.5% opacity).
- Added Tactical Command headers and module labels.
- Introduced Exo 2, Lexend and IBM Plex Mono typography and initial dark panel/control styling.
- Preserved the cinematic main menu, Phantom HUD and existing drill logic.
- Pending: browser verification, exact panel edge and bloom refinements, Cadence Trainer layout and remaining module redesigns.
- Light mode and architecture overhaul remain deferred.

### Phase 2 — Cadence Trainer appearance
- Expanded the centered workspace to 760px and applied Tactical Frame styling.
- Corrected inherited stage sizing, centered command and feedback, enlarged Either Foot control, and applied universal typography.
- Updated training subtitle and initial outline icons; added responsive spacing.
- Preserved existing question, cadence, timing, settings and scoring logic.
- Pending: deployed browser review, refined sole artwork, attempt indicators and icon-state verification.
