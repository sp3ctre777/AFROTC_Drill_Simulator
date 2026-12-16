# DET330-AFROTC-Drill-Simulator
Interactive AFROTC Flight Commander Drill Training Simulator

**Creator & Developer:** Galia, Emmanuel III

**Website:** [Launch the DET 330 Drill Simulator](https://sp3ctre777.github.io/DET330-AFROTC-Drill-Simulator/)

## Version history — newest first

### Version 3.55 — Community Feedback
- **Interface:** Added sixth Tactical Avionics menu button, Submit Feedback.
- **Feedback:** Opens the [Google feedback form](https://forms.gle/kpgqF8JxK7ZLvKek7) in a new tab.
- **Preserved:** Existing simulator mechanics, guide, menu artwork and Golden Version 3.37.

### Version 3.54 — Tactical Avionics
- **Graphics:** Approved pre-sunrise Armory artwork, synchronized sprite-sheet marching at 120 steps/min, paved foreground and blue-purple ground shadows.
- **Interface:** Aviation-inspired title, numbered solid-blue cockpit navigation, foreground UI, creator credit and motto; logo temporarily removed.
- **Integration:** Existing Simulator and Guide routes, Settings animation toggle, About and Version History retained.
- **Preserved:** Drill mechanics and Golden Version 3.37.
- **Pending:** Live desktop/mobile visual testing and foot-sliding verification; environmental effects and Training Academy deferred.

### Version 3.53 — Main Menu Overhaul
- **Main Menu:** Cinematic blue theme, illustrated Armory backdrop, animated ten-person column using simulator slots, corrected guidon arm, creator footer and responsive navigation.
- **Features:** Settings with background animation toggle, About and Version History dialogs; existing Simulator and Guide routes retained.
- **Preserved:** Simulation mechanics, Guide and Golden Version 3.37.
- **Pending:** Original DET 330 logo asset, architectural and drill accuracy verification, browser visual testing.
- **Roadmap:** Training Academy deferred.

### Version 3.51–3.52 — Formation Logic Correction
- **v3.52:** Restored earlier guidon placement logic adapted to base layout; unconventional sequences remain unverified.
- **Facing:** Line/column classification derived from actual element alignment and heading, including repeated and mixed turns.
- **Personnel:** Fixed base slots during facing movements; heading-aware guidon placement and CC marching-post tracking.
- **Validation:** 8,748 programmatic geometry checks passed across six-command sequences from both starting formations.
- **Limitations:** Browser animation, edge spacing and nonstandard commander/guidon posts require visual and local drill validation.

### Version 3.50 — Page Routing
- **Navigation:** Dedicated URLs for [Main Menu](https://sp3ctre777.github.io/DET330-AFROTC-Drill-Simulator/#home), [Simulator](https://sp3ctre777.github.io/DET330-AFROTC-Drill-Simulator/#simulator) and [Guide](https://sp3ctre777.github.io/DET330-AFROTC-Drill-Simulator/#guide).
- **Refresh and history:** Selected page retained on refresh; browser back/forward and direct bookmarks supported.
- **Preserved:** Existing layouts, drill mechanics and Guide Practice navigation. Active simulation state is not saved on refresh.

### Version 3.49 — Mobile Optimization
- **Responsive layout:** Stacked tablet/mobile panels and proportionally scaled mobile formation canvas.
- **Mobile controls:** Collapsible personnel and command references, larger touch targets and adaptive command input.
- **Guide:** Responsive tabs, cards and formation diagrams.
- **Preserved:** Desktop styling, personnel artwork and drill mechanics.

### Version 3.48 — Aesthetic Remark
[Launch current simulator](https://sp3ctre777.github.io/DET330-AFROTC-Drill-Simulator/)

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
[Launch approved stable version](https://sp3ctre777.github.io/DET330-AFROTC-Drill-Simulator/golden-v3.37.html) · [Backup branch](https://github.com/sp3ctre777/DET330-AFROTC-Drill-Simulator/tree/golden-v3.37)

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

## Experimental concepts

- Three-quarter camera view with cardinal-direction markers: preview only; not implemented in the simulator.
