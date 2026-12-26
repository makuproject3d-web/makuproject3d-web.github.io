# FlexKey simracing

Parametric generator for sim-racing parts that combine rigid, flexible, translucent and coloured filament in one print, designed around four independent toolheads.

**Status: prototype. Nothing has been printed yet.** Files are checked in software only.

Open it: https://makuproject3d-web.github.io/flexkey-simracing/ (English, French, Spanish, Italian)

Console docks, controller stands and light gun holders live in [FlexKey](https://github.com/makuproject3d-web/flexkey), a separate project.

## Parts
- **Cable clip**: snap ring for round tubes, or a plug that squeezes into the slot of an aluminium profile
- **Cable cover**: a hood that hides the plugs behind a wheel base. It stands on the support plate on two TPU-padded feet with long bolt slots, and its skirt hangs past the edge so the cables drop inside it
- **Power supply holder**: two padded loops for the power brick of a wheel base, flat or on its edge, with an optional end stop
- **Wheel holder**: a padded hook for the rim. Round wheels hang from it; open-top and formula wheels stand in two hooks. Fits a rig or a wall, with two screws per hook and presets for both
- **Phone holder**: arm, tilting cradle and sliding upper jaw, for phones 62 to 92 mm tall lying on their side
- **VR headset holder**: Quest 2 and 3, PS VR and PS VR2, with their controllers
- **Pull coupons**: a lab test for the joints

The power supply, wheel and phone holders share the same fixings: a two-piece TPU-lined clamp on a round tube, bolts and T-nuts on an aluminium profile (M5, M6 or M8), or screws on a wall.

## Cable cover: measure first
**Every preset is an estimate.** Measure the width of the plugs, the height from the plate to the lowest air vent, how much plate is left behind the base, and how far the cables stick out. Cover the plugs only, never the vents, and check that the base stays cool. It prints on its back panel, without supports by design.

## The core idea
PETG and TPU are held by geometry instead of relying on adhesion alone. Every flexible part grows flared keys into the rigid part. Three parameters drive all designs:

| Parameter | Range | Meaning |
|---|---|---|
| Key flare | 0 to 35° | how much wider the key gets inside the rigid body |
| Key depth | 1 to 5 mm | how far it reaches in |
| Joint gap | 0 to 0.4 mm | empty space around the key (0 = shared wall) |

The rigid pocket is always the flexible key grown by the gap, so two materials never share volume.

## Sim-racing sizes and where they come from
**Frames.** Oplite GTR 48 mm (maker). Trak Racer TR8, RS6 and TRX, 2 inch (maker). GT Omega Titan, 2 inch (maker). Fanatec ClubSport GT Cockpit 50 mm and Next Level Racing F-GT Pro 50 mm (published reviews). Next Level Racing GT Lite Pro, F-GT Lite and Victory 25 mm (published review and a user). Playseat Challenge 25 mm and Trophy 40 mm are taken from parts made by users: marked as estimates. Sim-Lab and Trak Racer aluminium rigs use 40 mm profile with an 8 mm slot. The 4.5 mm lip of the slot is the usual value for this profile, not a measurement on each rig.

**Power supplies.** Moza, Simagic and Simucube sizes come from brackets sold or shared by other users, or from forum measurements. The same wheel base can ship with different bricks, which is why some appear twice. **The three Fanatec sizes are estimates; the ClubSport DD one is read from a photo.** I found no reliable size for Thrustmaster, Logitech and Asetek: enter yours by hand.

**Wheels.** Diameters are published by the makers or in reviews. **All rim thicknesses and the room needed by the quick release are estimates.**

Shifter and handbrake mounts are left out on purpose: they take hard pulls, and nothing here has been load tested.

## VR headsets are not all held the same way
- **Strap headsets (Quest 2, Quest 3)** rest on a padded tray under the face cushion. The strap hangs in front.
- **Halo headsets (PS VR, PS VR2)** hang by their rigid head band on a rounded hook.
- **Controllers** sit on a second plate: rings on pegs (Quest 2, PS VR2 Sense), handles through a fork (Quest 3), or wands in cups (two PS Move for PS VR, which ships without motion controllers).

Makers only publish outside sizes. Tray, hook and controller sizes are estimates: measure yours, and test with something soft underneath. Two M4 x 16 join the two plates.

## Toolheads
| Toolhead | Part | Suggested material |
|---|---|---|
| T1 | Body | PETG |
| T2 | Flex | TPU 95A |
| T3 | Light | Clear PETG |
| T4 | Accent | PETG, any colour |

The 3MF holds one object with one part per toolhead. Toolhead numbers are written to `Metadata/model_settings.config`, following the importer in Snapmaker Orca's source (`bbs_3mf.cpp`). Load your own filament profiles before slicing. If the assignment is lost, import the STL files together as one object and set the toolheads by hand.

## How this differs from beam interlocking
Snapmaker Orca can already generate interlocking beams where two filaments touch. That is a slicing option applied to any contact surface. FlexKey puts the lock in the model: you choose where each key sits, how deep it goes and how much it flares, and you can see it before slicing. Which one holds better is an open question. The FLAT coupon, sliced once with beams off and once with beams on, is the control.

## Checks
`npm test` checks that every interface text exists in all four languages, then builds more than 3,000 parameter sets and verifies: closed solids, less than 0.05 mm³ shared between any two materials, a rigid body in one piece, flat on the bed, and within 270 x 270 x 270 mm or a visible warning. Nothing is load tested.

## Settings
`config.js` holds the addresses for messages, donations and the project list. Texts live in `i18n.js`.

## Run it
Any static host works, including GitHub Pages. Locally: `python3 -m http.server`, then open http://localhost:8000.

## Licence and credits
MIT. Bundles Manifold (Apache 2.0), three.js (MIT) and fflate (MIT). Developed with AI assistance (Claude). Not affiliated with Snapmaker or any sim-racing brand.
