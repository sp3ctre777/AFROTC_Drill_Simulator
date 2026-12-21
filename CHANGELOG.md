# Changelog

## V4.0 Alpha 2 — work in progress (not deployed)
- Guide-first staged assembly; then first element leader, remaining leaders and flight.
- Line formation references the current CC position on the prototype pad; unsuitable anchors are rejected.
- Preserved Alpha 1 save compatibility and blocked commands during assembly.
- Halt and mark-time transitions now model the last forward step and non-translating closure; resuming forward from mark time includes the additional in-place count.
- 20 regression tests pass; live animation and device testing outstanding.
- Exact spacing, automatic dress/ready-front, collision-free paths and applicable Det 330 procedures are still unverified.

## V4.0 Alpha 1 — internal development (not deployed)
### Architecture
- Preserved V3.67 as an unchanged standalone archive.
- Extracted 19 original scripts and 27 ordered CSS layers; added foundation and UI adapters.
- 23 scoped command records with DAFPAM references, no certified executions.

### Prototype behavior
- Desktop preparation/execution controls, mobile single-tap delivery adapter, and explicit rejection feedback/history.
- Stable-state local session save and recovery, remembered selection, hidden-page marching pause.
- Bounded positioning errors for detail personnel; existing COVER correction.
- Fallen-out CC movement on prototype pad, urgency timer, marching zoom.
- Terrain, assembly and camera-target contracts (not full map or procedural integration).

### Validation
- 14 Node tests passed; browser launch unavailable in execution environment.
- DAF publication and Det 025 reference reviewed; exact applicable AFROTC/Det 330 procedures unresolved.
- Five approved movements remain unimplemented; live visual parity and mobile/DAF testing outstanding.

## V3.67 — responsive simulator HUD
- Current public baseline, untouched. See README historical changelog.
