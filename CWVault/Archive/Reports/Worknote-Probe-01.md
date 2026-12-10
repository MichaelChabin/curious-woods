---
status: Worknote, 3 Nov 2026, from the "recent rows" chat. Michael's idea, not yet a spec. "I just don't want to lose this."
role: A probe on the 3D Earth that measures the Earth under her finger: a basic set in the lab first, specialized later; stories could be built around it alone.
related: Spec-Drain-the-Sea.md (the first probe: sea-floor age and magnetic stripes on the map), Lab-The-Ship.md (the instruments on a research ship), Earth-Layers-Inventory.md, Spec-Earth-3D.md, Ideas-Ledger.md (Plant a flag and watch where it goes)
pillar: Labs (the 3D Earth; a shelf tool any story can call)
intuitions: #9 how do you know? (every reading measures something unseen), #13 historical sweep (the probe works at any age), #10 modelling
---

# The probe

**The idea (Michael, 3 Nov).** A probe she moves over the Earth that reads what is under it. A basic set in the lab; specialized probes later; stories built around it.

**It already has a start.** Spec-Drain-the-Sea gives the map a probe that reads the sea floor's age and its magnetic stripes and goes quiet on land. Lab-The-Ship lists the instruments Michael ran aboard the *Mauna Wave* in 1987: depth, magnetics, gravity, position. A general probe is those instruments, carried by her finger.

## A basic set, from data already in the repo

| Reading | Source in `cw-deploys/_data/` or the code |
|---|---|
| Height and depth: land, sea level, sea floor | ETOPO 2022 |
| Age of the sea floor | agegrid (Seton and others) |
| Magnetics: the stripes | EMAG2 v3 |
| Ice thickness, at any age this side of the seam | ICE-6G |
| Trees: how much of the ground is forest (today) | PROBA-V tree cover (Michael: "Trees hadn't occurred to me") |
| Where this spot was at the age she has chosen, and how fast and which way it is moving | the plate model the globe already runs |

## Later, needing new data

- **Heat flow**: the heat coming up through the floor. The honest way to show the vents' story: the vents themselves are too small and the deep water too cold to show in any temperature map (the sea surface over a vent is no warmer), but the mid-ocean ridges glow in heat flow.
- **Gravity**: how the whole sea floor was finally mapped, from satellites. Michael's ship collected it too.
- **Crust thickness**: about 7 km under the oceans, 30 to 70 under the continents (CRUST1.0).
- **Earthquakes and volcanoes** nearby.
- **Surface temperature and rain**, today.
- **Continental rock ages** (a later layer; Spec-Drain-the-Sea already says so).

**Density** is mostly two numbers (continents about 2.7 times water, the ocean floor about 3); better told as why continents ride higher than probed tile by tile. Density with depth belongs to *Cut open*.

## Stories it could carry (seeds, not drafts)

- The ridges are warm: heat flow along the mid-ocean ridges, and the vents' strange life.
- The sea floor seen from space: gravity, and how the last unmapped part of the Earth was mapped.
- The ship: Michael's own cruises, the echo sounder, the strip chart (Lab-The-Ship, his details to check).
- Where my town was: a probe planted at home, carried back through the ages (the ledger's *Plant a flag*).
- The forests of the world, and what a satellite sees.

## Open

- One probe that switches what it reads, or several probes on a shelf.
- How a reading is shown: a number, a word, a small graph as she drags.
- Whether the probe reads the past too (sea-floor age then, ice then, where the spot was then) or only today, reading by reading.
- Where the basic set falls in Spec-Earth-3D's *Getting there*.
