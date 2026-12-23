# V4.0 Alpha 2 — training prototype

Alpha 1 and V3.67 are preserved. Alpha 2 remains an uncertified training prototype.

## Assembly increment

- The guide takes the reference slot first; the first element leader follows, then the other element leaders and the remaining cadets. The staged clock advances only while the simulator is active. Commands are blocked during staging, and reset cancels the assembly.
- Line targets retain the current CC anchor and are derived from the planned guide slot on the existing nominal grid; an anchor that cannot fit the prototype pad is rejected. Offsets persist across stationary facing and local session restoration. Older stable snapshots default to zero offset.
- Direct column assembly remains a local unverified prototype. It uses the legacy column target layout rather than the selected CC anchor.
- This is **not** a complete procedural animation: staging uses fixed 1.9-second phase windows and existing straight CSS movement. Cadets may cross each other's paths. Actual guide approach/facing, automatic dress and ready-front arm/head movements, exact 3-pace placement, arm-length interval, squared-off geometry, commander movement and collision-safe routes are outstanding. No claim of DAF certification.

## Reference review

DAFPAM 34-1203, 13 September 2022, sections 4.3.1.1–4.3.1.4, describe guide placement facing the flight sergeant, first element centered three paces from that person, guide and element leader automatic alignment, followed by the remainder of the flight. The staged prototype implements only the ordering and reference concept. The separate CC adaptation and DC role require applicable AFROTC/Det 330 verification. Direct column fall-in is not established by these paragraphs.

Official source: https://static.e-publishing.af.mil/production/1/af_a1/publication/dafpam34-1203/dafpam34-1203.pdf
Accessible publication copy: https://www.jsums.edu/afrotc/files/2025/04/dafpam34-1203-Drill-and-Ceremonies-CAO-13SEP22.pdf

## Cadence transition increment

DAFPAM 34-1203 sections 3.10.2 and 3.12.1–3.12.3 establish the sequence for HALT, Mark Time from forward march, and Forward March from mark time. The simulation now queues execution on the accepted footfall and preserves one full 24-inch forward step (when advancing) followed by a non-translating closure interval for halt and mark time. Resuming from mark time waits for an additional in-place count before forward translation. The existing cadence clock remains at 120 SPM.

This models translation and command-state timing, not certified body/foot animations. The existing input grace may admit execution slightly after the nominal strike; that grace is a gameplay setting. Validation of foot phase, foot closure, arm swing, local commander/guide travel and exact visual poses is outstanding.

## Regression gates

Run `node --test tests/*.test.cjs`. Alpha 1 baseline passed 14/14; the assembly increment adds three tests for staged ordering, rejected placement and column prototype; the cadence increment adds three tests for forward-to-mark-time, mark-time-to-forward, and either-foot halt. All 20 tests pass. Browser/mobile verification remains blocked in this environment (Chromium launcher present, binary missing). Test harness mocks rendering, so visual and device parity are not established.

Next: full role-specific alignment, rear/column marching, physical layout validation, browser/mobile tests. Map routing and artwork integration remain separate milestones.

## Drill Guide integration

Approved revision 8 is integrated into the original guide route. The original tactical header, Phantom navigation, simulator engine and style layers remain. Shadow DOM isolates the guide styles and interactions; Practice remains a reference quiz, not an engine command. The guide references DAFPAM 34-1203 only. Simulator conventions and unresolved posts remain explicitly labelled. Dress Right, DRESS is deferred from the guide, not removed from the existing engine.

Desktop browser smoke tests passed: main menu to guide, four tabs, inverted column display and text-only facing hover, DCID order, combined GB/Guide, 22 searchable command cards, HALT practice feedback, Phantom return to simulator and stable-session recovery. The 20 engine/foundation regression tests passed again. Physical mobile device tests and procedural certification remain outstanding.
