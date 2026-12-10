---
status: Report, 9 Dec 2026. Step 6 of the time band bench, built on `8cf88550` (step 5, committed and pushed). Checked in the pane at 1,024 × 768, 768 × 1,024, 1,180 × 820 and 820 × 1,180 with a mouse, and with real taps on the iPad Air simulator. Reported first, as the prompt asks; committed (`a2d4df93`) and pushed on Michael's word "Yes please commit and push step 6", 9 Dec.
role: What step 6 did to the bench. Mammals now opens into eleven groups and the dinosaur families into single creatures, all dated from the Paleobiology Database. A tap past the second level focuses. A short ribbon is never drawn narrower than 3 px. Two new sentences. The report covers the date table, what was set aside, what was left out, and what needs Michael's eye.
related: Prompt-Build-Time-Band-Bench-06.md (Michael's prompt, as it arrived), Prompt-Revise-Time-Band-Bench-06-01.md (the chat's copy; the same words), Draft-Fossil-Record-Kinds-04.md (the list), Report-Time-Band-Bench-05.md (step 5)
updated: 2026-12-09
---

# The time band bench, step 6: the first branch

## The answer first

All four parts are done. The data check finds no faults in either band file.

- **69 new entries.**
  - 10 new classes: Egg-layers, Pouched, Gnawers, Trunks, Primates, Apes, Hoofed, Whales, Hunters and Sloths.
  - 39 mammals.
  - 20 dinosaur creatures.
- **Every entry is dated from the database**, and every one has `checked: true`. No `text` was written.
- **Six ends close to now keep the list's dates.** These are mammoths, mastodons, sabre-tooths, giant ground sloths, glyptodonts and Tasmanian tigers. The database's youngest layer for them is the whole Holocene, which says less than the list knows.
- **17 beginnings differ from the list's date by more than 5 My.** They are marked in the table in part 1. The largest:
  - Platypuses: +72 My. The database files *Steropodon*, from the Cretaceous, among the platypuses.
  - Opossums: +35 My.
  - Spinosaurus: +16 My.
  - Bears, Giganotosaurus and Argentinosaurus: +12 to +13 My.

  The two Argentine dinosaurs are early because the database dates their formations to the Albian. Most now place those formations in the Cenomanian.
- **Taps past the second level now focus.** Plants, Quilted, Animals and Fungi are the first level. Shells and Backbones are the second. Every class below them focuses when tapped.
  - Because of this, the deepest in-place opening is 17 rows, and it fits at every size checked. Nothing rolls.
  - The three-deep collision from Report 05's picture 23 can no longer happen.
- **No ribbon is narrower than 3 px.** No ribbon is widened at the arrival, with Dinosaurs focused, or with Tyrants focused (0, 0, 0). The widening shows only when a dinosaur family with a one-layer creature is focused:

  | Family focused | Ribbons widened |
  |---|---|
  | Long-necks | 1 |
  | Duckbills | 1 |
  | Horned | 2 |
  | Sickle | 2 |

- **The late first tap did not happen.** I tapped Backbones on the simulator while the Earth was still loading, and it opened at once (picture 27). I did not chase it further.

Three things I saw that the prompt did not ask about. They are in *Needs Michael's eye*:

- **A focused dinosaur family is mostly empty.** Each family keeps its own database dates, and those reach far back to early relatives. Its creatures are all late. Tyrants focused spans 171 to 66 Ma, while Albertosaurus and Tyrannosaurus sit together in the last 3 My (pictures 04, 23). Apes is the same: 25 Ma to now, with Humans and Orangutans in the last 4 My (picture 17).
- **The panel gives small numbers to three decimals.** Examples: "from 7.615 Ma" for Mammoths, and "3.957 Ma" for Humans and Echidnas. This is step 5's rule for anything under 10 Ma. Step 5's kinds had round dates, so it never showed.
- **An end close to now cannot be seen on the band.** Even at the narrowest span, the last 10 million years, the mammoth ribbon ends 0.3 px short of the elephants' (picture 16). Only the panel tells.

Changed:

- `cw-deploys/experiments/time-band.html`: 58 lines.
- `cw-deploys/stories/band-life.json`: the new kinds, its version line and one paragraph of `_about`.

`experiments/time-lab.html`, `stories/band-composers.json` and every shared script are unchanged; `git diff` on them is empty. `CW_VERSION` is `2026-12-09 8cf8855 · time-band step 6`.

## 1. The data

### The nesting

The nesting follows the list exactly:

- **Mammals** is a class of eleven groups: Egg-layers, Pouched, Primates, Hunters, Gnawers, Trunks, Hoofed and Sloths, which are classes; and Thunder beasts, Bats and Rabbits, which are single kinds.
- **Whales** is a class inside Hoofed. Walking whales has a land ribbon; Great whales and Dolphins are ocean.
- **Seals** is inside Hunters, ocean only.
- **Apes** is a class inside Primates, holding Humans and Orangutans.
- **Bats** is air.
- **Each dinosaur family** holds its creatures. Birds stays a single kind.

Every class keeps its own dates: Mammals, Synapsids and each dinosaur family. The page widens a class only where its children reach further, as at step 5. It widens seven ribbons:

| Class | Widened |
|---|---|
| Whales | a land ribbon, 52.035 to 44.55 |
| Hoofed | an ocean ribbon, 52.035 to now |
| Hunters | an ocean ribbon, 30.6 to now |
| Mammals | air from 52 to 53.55; ocean from 49 to 52.035 |
| Synapsids | the same as Mammals |

The ocean stripes on Hoofed and Hunters show this widening (picture 12).

### How the dates were taken

For each kind, I looked up the name in the database. I read its twelve oldest, twelve youngest and twelve surest-oldest records, and saved them in `Time-Band-Bench-06-Dec09/pbdb/`, with a README listing the URLs.

- **The beginning** is the middle of the oldest sound record's layer.
- **The end** is the middle of the youngest record's layer.
- **A layer reaching 66 Ma** gives the end 66.04.
- **A living kind** runs to now.

Each kind's `_dates` says which name was looked up, which record was oldest and youngest, what was set aside, and the list's date before.

### The table

Dates are in Ma. "Far" marks a beginning more than 5 My from the list's. *Under* omits Animals and Backbones.

| Under | Name | Dates used, Ma | The list | Far? |
|---|---|---|---|---|
| Synapsids/Mammals | Egg-layers (class) | land 123.585 to now | — |  |
| Synapsids/Mammals/Egg-layers | Platypuses | land 97.2 to now | 25 Ma | **+72 My** |
| Synapsids/Mammals/Egg-layers | Echidnas | land 3.9565 to now | 15 Ma | **-11 My** |
| Synapsids/Mammals | Pouched (class) | land 114.835 to now | — |  |
| Synapsids/Mammals/Pouched | Opossums | land 64.7 to now | 30 Ma | **+35 My** |
| Synapsids/Mammals/Pouched | Kangaroos | land 25.17 to now | 25 Ma |  |
| Synapsids/Mammals/Pouched | Wombats | land 21.64 to now | 25 Ma |  |
| Synapsids/Mammals/Pouched | Koalas | land 28.47 to now | 25 Ma |  |
| Synapsids/Mammals/Pouched | Tasmanian tigers | land 25.17 to 1936 | 25 Ma to 1936 |  |
| Synapsids/Mammals | Gnawers (class) | land 57.62 to now | — |  |
| Synapsids/Mammals/Gnawers | Beavers | land 35.805 to now | 37 Ma |  |
| Synapsids/Mammals/Gnawers | Squirrels | land 48.5 to now | 36 Ma | **+12 My** |
| Synapsids/Mammals/Gnawers | Porcupines | land 30.6 to now | 30 Ma |  |
| Synapsids/Mammals/Gnawers | Mice and rats | land 18.215 to now | 16 Ma |  |
| Synapsids/Mammals | Rabbits | land 52.035 to now | 53 Ma |  |
| Synapsids/Mammals | Thunder beasts | land 53.55 to 30.6 | 56 to 34 Ma |  |
| Synapsids/Mammals | Trunks (class) | land 57.62 to now | — |  |
| Synapsids/Mammals/Trunks | Mastodons | land 28.47 to 11,000 years ago | 27 Ma to 11,000 years ago |  |
| Synapsids/Mammals/Trunks | Elephants | land 12.725 to now | 7 Ma | **+6 My** |
| Synapsids/Mammals/Trunks | Mammoths | land 7.615 to 4,000 years ago | 5 Ma to 4,000 years ago |  |
| Synapsids/Mammals | Primates (class) | land 64.7 to now | — |  |
| Synapsids/Mammals/Primates | Monkeys | land 25.17 to now | 35 Ma | **-10 My** |
| Synapsids/Mammals/Primates | Apes (class) | land 25.17 to now | 25 Ma |  |
| Synapsids/Mammals/Primates/Apes | Orangutans | land 1.677 to now | 2 Ma |  |
| Synapsids/Mammals/Primates/Apes | Humans | land 3.9565 to now | 2.8 Ma |  |
| Synapsids/Mammals | Hoofed (class) | land 57.62 to now | — |  |
| Synapsids/Mammals/Hoofed | Horses | land 53.55 to now | 56 Ma |  |
| Synapsids/Mammals/Hoofed | Rhinos | land 42.89 to now | 50 Ma | **-7 My** |
| Synapsids/Mammals/Hoofed | Camels | land 42.8 to now | 45 Ma |  |
| Synapsids/Mammals/Hoofed | Deer | land 35.805 to now | 25 Ma | **+11 My** |
| Synapsids/Mammals/Hoofed | Cattle and antelopes | land 30.6 to now | 20 Ma | **+11 My** |
| Synapsids/Mammals/Hoofed | Giraffes | land 18.215 to now | 20 Ma |  |
| Synapsids/Mammals/Hoofed | Hippos | land 19.51 to now | 16 Ma |  |
| Synapsids/Mammals/Hoofed | Whales (class) | sea 52.035 to now | — |  |
| Synapsids/Mammals/Hoofed/Whales | Walking whales | land 52.035 to 44.55 | 50 to 45 Ma |  |
| Synapsids/Mammals/Hoofed/Whales | Great whales | sea 37.9 to now | 34 Ma |  |
| Synapsids/Mammals/Hoofed/Whales | Dolphins | sea 19.51 to now | 11 Ma | **+9 My** |
| Synapsids/Mammals | Bats | air 53.55 to now | 52 Ma |  |
| Synapsids/Mammals | Hunters (class) | land 64.7 to now | — |  |
| Synapsids/Mammals/Hunters | Dogs | land 42.8 to now | 40 Ma |  |
| Synapsids/Mammals/Hunters | Cats | land 30.6 to now | 30 Ma |  |
| Synapsids/Mammals/Hunters | Bears | land 32.85 to now | 20 Ma | **+13 My** |
| Synapsids/Mammals/Hunters | Hyenas | land 18.215 to now | 20 Ma |  |
| Synapsids/Mammals/Hunters | Seals | sea 30.6 to now | 25 Ma | **+6 My** |
| Synapsids/Mammals/Hunters | Sabre-tooths | land 14.4 to 10,000 years ago | 16 Ma to 10,000 years ago |  |
| Synapsids/Mammals | Sloths (class) | land 56.5 to now | — |  |
| Synapsids/Mammals/Sloths | Armadillos | land 56.5 to now | 55 Ma |  |
| Synapsids/Mammals/Sloths | Giant ground sloths | land 30.6 to 10,000 years ago | 35 Ma to 10,000 years ago |  |
| Synapsids/Mammals/Sloths | Glyptodonts | land 32.5 to 10,000 years ago | 20 Ma to 10,000 years ago | **+12 My** |
| Dinosaurs/Long-necks | Brachiosaurus | land 155.055 to 146.15 | 154 to 150 Ma |  |
| Dinosaurs/Long-necks | Diplodocus | land 152 to 146.15 | 154 to 152 Ma |  |
| Dinosaurs/Long-necks | Brontosaurus | land 148.95 to 146.15 | 152 to 151 Ma |  |
| Dinosaurs/Long-necks | Argentinosaurus | land 108.2, one layer | 96 to 92 Ma | **+12 My** |
| Dinosaurs/Plated | Stegosaurus | land 152 to 146.15 | 155 to 150 Ma |  |
| Dinosaurs/Armoured | Ankylosaurus | land 69.1 to 66.04 | 68 to 66 Ma |  |
| Dinosaurs/Tyrants | Albertosaurus | land 69.1 to 66.04 | 71 to 68 Ma |  |
| Dinosaurs/Tyrants | Tyrannosaurus | land 69.1 to 66.04 | 68 to 66 Ma |  |
| Dinosaurs/Allosaurs | Allosaurus | land 155.055 to 146.15 | 155 to 150 Ma |  |
| Dinosaurs/Allosaurs | Giganotosaurus | land 111.65 to 108.2 | 99 to 97 Ma | **+13 My** |
| Dinosaurs/Horned | Protoceratops | land 77.9, one layer | 75 to 71 Ma |  |
| Dinosaurs/Horned | Styracosaurus | land 77.9, one layer | about 75 Ma |  |
| Dinosaurs/Horned | Triceratops | land 69.1 to 66.04 | 68 to 66 Ma |  |
| Dinosaurs/Sickle | Utahraptor | land 134.825, one layer | about 125 Ma | **+10 My** |
| Dinosaurs/Sickle | Deinonychus | land 117.3 to 106.85 | 115 to 108 Ma |  |
| Dinosaurs/Sickle | Velociraptor | land 77.9, one layer | 75 to 71 Ma |  |
| Dinosaurs/Spinosaurs | Spinosaurus | land 114.835 to 97.2 | 99 to 94 Ma | **+16 My** |
| Dinosaurs/Duckbills | Parasaurolophus | land 77.9, one layer | 76 to 73 Ma |  |
| Dinosaurs/Duckbills | Edmontosaurus | land 77.9 to 66.04 | 73 to 66 Ma |  |
| Dinosaurs/Domeheads | Pachycephalosaurus | land 69.1 to 66.04 | 70 to 66 Ma |  |

### Notes on the far dates

- **The rule takes the middle of a layer, so a whole stage counts as one date.** The Maastrichtian, 72.2 to 66 Ma, makes six late dinosaurs begin at 69.1. Albertosaurus is one of them, though the list has it at 71 to 68.
- **The Campanian middle is 77.9.** That is why Velociraptor, Protoceratops, Styracosaurus and Parasaurolophus each come out as one layer, a single moment.
- **Humans begin at 3.96 Ma.** The oldest *Homo* record, from the Chemeron Formation, is filed with a layer that is the whole Pliocene. The fossil itself is about 2.4 Ma. Its `_dates` says so.
- **Platypuses at 97.2 Ma is Steropodon**, which the database places in Ornithorhynchidae. The next oldest is Monotrematum, at 63.8 Ma.
- **Opossums at 64.7 Ma is a Didelphidae indet. of the Puercan**, the first age after the asteroid, from the Frenchman Formation, Canada. I set aside the Cretaceous records filed under the family's old, wide meaning. The oldest opossum of a living kind, *Marmosa laventica*, would give 12.4 Ma.
- **Group classes come from the database's group.** Gnawers is Rodentia, Trunks is Proboscidea, Hoofed is Perissodactyla with Artiodactyla, Hunters is Carnivora and Sloths is Xenarthra. Each class's own oldest record is earlier than its kinds'. That is why Gnawers starts at 57.6 when its oldest kind, Squirrels, starts at 48.5.

### Records set aside

There are 34 kinds with something set aside, each named in its `_dates`. Most are records whose layer is a whole era (66 to 0 Ma), or a whole epoch where the stage is known. These were set aside as misfiled or doubtful:

- **Mammoths.** *Mammuthus lamarmorae*, Sardinia, filed 11.63 to 5.09 Ma. It is the dwarf mammoth of the Late Pleistocene.
- **Tyrannosaurus.** Three Late Campanian records, from Dinosaur Park, Kirtland and Fruitland. *T. rex* is known only from the last few million years before the asteroid.
- **Triceratops, Pachycephalosaurus and Velociraptor.** Each has a Dinosaur Park Formation record. Velociraptor's is teeth once called *Velociraptor*.
- **Albertosaurus.** Campanian records of *Albertosaurus sp.* and an Oldman *A. sarcophagus*: the name's older use, which covered *Gorgosaurus*.
- **Stegosaurus.** An Early Cenomanian Cedar Mountain record and a Chinese Barremian one.
- **Spinosaurus.** Two Middle Campanian loose teeth from the Quseir Formation, 20 My younger than any other.
- **Giant ground sloths and Glyptodonts.** The San Julián collection dates *Megatherium* and *Glyptodon* to the Late Oligocene.
- **Seals.** A Bartonian phocid from Kazakhstan, ten million years older than any other seal.
- **Sabre-tooths.** An unnamed Late Oligocene to Early Miocene machairodont from Kazakhstan.
- **Thunder beasts.** A single unnamed Late Oligocene brontothere from Georgia, six million years younger than any named one.
- **Sloths (the class).** *Asiabradypus*, an Asian Paleocene find few accept as a sloth.
- **Opossums.** The Judith River Cretaceous "Didelphidae indet." and *? Thlaeodon*.
- **Mice and rats.** I used Murinae. The database's Muridae begins with *Mysops*, an Eocene rodent filed under the old meaning.
- **Mastodons.** I used Mammutidae. The genus *Mammut* holds old catch-all records (*Mastodon sp.*, *Gomphotherium*).

### The five left out, and orangutans

None of the five is added. Here is what the database holds:

| Kind | What the database holds |
|---|---|
| Gorillas (*Gorilla*) | 0 records |
| Chimpanzees (*Pan*) | 0 records |
| Gibbons (Hylobatidae) | 14 records, all Early Pleistocene of China and later (2.58 to 0.77 Ma) |
| Lemurs (Lemuroidea) | 51 records, all Holocene. The wider Lemuriformes adds *Plesiopithecus*, Rupelian, Egypt, whose place is argued. |
| Tree sloths (*Bradypus*, *Choloepus*) | 3 records each, all Holocene |

**Orangutans went in.** *Pongo* has 24 records, the oldest from the Early Pleistocene of China, giving 1.677 Ma. Without gorillas, chimpanzees and gibbons, Apes holds only Humans and Orangutans. Its `_dates` names the left-out animals.

### Brontosaurus

The database accepts *Brontosaurus* as a valid genus, with 23 records. Records first identified as *Apatosaurus excelsus* are now filed under *Brontosaurus excelsus*. The dates are Kimmeridgian–Tithonian to Tithonian: 148.95 to 146.15.

### Ends close to now

The six near-now ends keep the list's dates. The database gives each one the whole Holocene, 11,700 years ago to now, and the middle of that, 5,850 years ago, says less than the list knows.

In the panel, an end under 1,000 years ago is a calendar year. An end from 1,000 years ago up to the calendar's start is "about N years ago", rounded to a thousand. Older ends are as before.

| Kind | The panel says |
|---|---|
| Mammoths | Fossils on land from 7.615 Ma to about 4,000 years ago. |
| Mastodons | from 28.5 Ma to about 11,000 years ago |
| Sabre-tooths, Giant ground sloths, Glyptodonts | to about 10,000 years ago |
| Tasmanian tigers | Fossils on land from 25.2 Ma to 1936. |

Tasmanian tigers are held as 0.00009 Ma, which is 90 years before 2026. In 2027 the page will read 1937. A fixed year would need a new kind of end in the data.

### Small changes to the check and the events

- **The check now allows a ribbon whose from and to are equal**, for the one-layer creatures. It still refuses a ribbon that runs the wrong way.
- **Three events were attached** from the store, none new:
  - `the-asteroid` on every creature ending at 66.04;
  - `pakicetus` on Walking whales;
  - `homo-sapiens` on Humans.

## 2. A tap focuses past the second level

```
const levelOf = n => { let d = 1; for (let p = n.parent; p; p = p.parent) d++; return d; };
const opensInPlace = n => levelOf(n) <= LOOK.openDepth;   // openDepth: 2
```

- A tap on a class at level 1 or 2 opens it in place, as before.
- A tap on a class at level 3 or deeper focuses it. It is read, the band widens to it, and the line of words grows.
- The same rule holds inside a focus. With Mammals focused, a tap on Hoofed focuses Hoofed. A tap on a single kind only reads it.
- *focus* stays in the panel only for level 1 and 2 classes. A deeper class's panel has *pin* alone, since a tap already focuses it.
- The small roll on entering a focus is unchanged.
- I added one sentence to the gestures table under *Tap a row*: "A class further in is focused instead."

**Back.** Opening in place does not push history, so from Plated focused there are two backs: to Dinosaurs, then to Backbones open (picture 09). The third back is not shown. *the opening view* gives the arrival (picture 10).

**The most rows, and the roll.**

- The deepest in-place opening has Plants, Animals, Shells and Backbones open: 17 rows, 306 px of content.
- The band holds 316 px at 1,024 × 768, 400 at 768 × 1,024 and 368 at 1,180 × 820. So nothing rolls.
- The most rows any focus shows is 11, for Mammals or Dinosaurs.
- I focused every one of the 25 deeper classes at each size. Every one fits without rolling.

**Report 05's picture 23**, retaken at 820 × 1,180: Animals, Shells, then a tap on Clams and snails. Clams and snails now focuses (picture 25), so *Animals* no longer runs into Shells' years. At 820 wide, the deepest in-place opening also fits cleanly (picture 26).

## 3. A very short ribbon

`ribbonX(rb)` gives a ribbon's ends on screen. A ribbon narrower than `LOOK.ribbon.least` (3 px) is widened to 3 px, centred on its true span, and kept inside the band. The hairline, the panel, the tap and the widening of classes all use the true dates.

| State | Ribbons widened |
|---|---|
| The arrival | 0 |
| Dinosaurs focused | 0 |
| Tyrants focused | 0 |
| Long-necks focused | 1 (Argentinosaurus) |
| Duckbills focused | 1 |
| Horned focused | 2 |
| Sickle focused | 2 |

A one-layer ribbon's panel reads, for example, "Fossils on land from one layer, about 108 Ma." (picture 07).

## 4. Two sentences

- Under the key: "A ribbon runs from the oldest fossil found to the youngest. Older ones may yet turn up. *The kinds shown are a few of many.*"
- In *How this works*, after the sentence on ribbons: "*A short ribbon means few fossils have been found, not that the creature lived briefly.*"

Both are the chat's words, marked in the page as Michael's to revise.

## Checks and pictures

The pictures are in `Time-Band-Bench-06-Dec09/`. I checked the page in the pane with a mouse and with real taps in Safari on the iPad Air 11-inch (M2) simulator. There were no console errors on the band or the lab. `tools/check-deploys.sh` reports "no faults in the bands' data (2 file(s))".

It also reports two errors, *no-stamp*, on `experiments/simple_rules/dragon-dots-bench-01.html` and `dragon-folds-bench-01.html`. Both are untracked files from another session, not this step's.

| What the prompt asked to see | Picture |
|---|---|
| the arrival | 01; 21 (768 × 1,024) |
| Backbones opened in place, then a tap on Dinosaurs | 02, 03; 22 (768); 27, 28 (simulator) |
| a tap on Tyrants | 04, 05 (Tyrannosaurus read); 23 (768); 29, 30 (simulator) |
| Long-necks focused | 06, 07 (Argentinosaurus, one layer) |
| Plated focused | 08 |
| back to the arrival | 09 (two backs), 10 (*the opening view*); 31, 32 (simulator) |
| Synapsids, then Mammals: eleven groups, Thunder beasts ending alone | 11, 12; 33, 34 (simulator) |
| Hoofed closed with its ocean stripe, then focused with Whales | 12, 13; 35 (simulator) |
| Whales focused, Dolphins read | 14 |
| Trunks focused, mammoths and mastodons near now | 15; 16 at the narrowest span, 10 My |
| Apes focused | 17 |
| Sharks pinned, then Mammals focused | 18 |
| at 820 wide: the deepest in-place opening; picture 23 retaken | 26; 25 |
| the deepest in-place opening at 1,180 × 820 | 24 |
| the composers at 1787, Mozart read | 19 |
| the lab, unchanged | 20 |

**Before and after.** I compared the step 5 page, served from a worktree of `8cf88550`, with this one:

- The arrival's band: identical.
- The composers at 1787 with Mozart read: identical.
- With Backbones and Shells open, only the Synapsids row differs, by its widened air and ocean stripes.

### Seen while checking

- **The late first tap did not happen.** I tapped Backbones on the simulator before the Earth appeared, and it opened at once (picture 27). One run is not proof.
- **The panel covers the end of the header line at 768 wide** ("Showing on… Dinosaurs", picture 22). This is step 5's layout, not this step's.
- **The "now" word** sits at the band's mid-height beside the right edge, as at step 5. With 11 rows it falls beside Hoofed's ends (picture 12) and can look like that row's label.
- **Names inside ribbons:** only *Seaweeds*, with Plants open, as at step 5. None of the new names fall inside a ribbon in any state checked.

## Choices I made where the prompt left one

- **Level counting.** Levels are counted from the top, with Plants, Quilted, Animals and Fungi at level 1. `LOOK.openDepth` is 2.
- **A deeper class's panel has no *focus***, since the tap has already focused it. The prompt asked that the word stay only for levels 1 and 2.
- **One sentence added to the gestures table:** "A class further in is focused instead."
- **The group classes were looked up in the database** and marked `checked: true`.
- **Names used for a group:**
  - Rabbits as Leporidae; Lagomorpha would give 57.62.
  - Mice and rats as Murinae.
  - Mastodons as Mammutidae.
  - Giant ground sloths as Mylodontidae with Megatheriidae.
  - Glyptodonts as Glyptodontidae.
  - Walking whales as Pakicetidae with Ambulocetidae.
  - Great whales as Mysticeti.
- **Opossums at 64.7 Ma**, not 12.4 (part 1).
- **Setting aside a wide layer.** A record was set aside when its layer was much wider than the stage it could be placed in, or a whole era or epoch. Each case is named in its `_dates`.
- **Near-now ends keep the list's dates**, with `checked: true` because the database's beginning is used. The `_dates` says the end is the list's.
- **The one-layer wording:** "from one layer, about N Ma".
- **The near-now wording:** "about N years ago", rounded to a thousand; under 1,000 years, a calendar year.
- **Events attached:** `the-asteroid`, `pakicetus` and `homo-sapiens`, all already in the store.
- **The check allows from equal to to.**
- **The 3 px floor is centred and kept inside the band**, so a ribbon at the band's edge grows inward.

## Needs Michael's eye

1. **The date table and the 17 far dates.**
   - Platypuses +72 My, Opossums +35, Spinosaurus +16.
   - Bears, Giganotosaurus, Squirrels, Glyptodonts and Argentinosaurus at +12 to +13.
   - Echidnas −11, Monkeys −10, Rhinos −7.
   - The rest are 6 to 11 My.

   The two Argentine dinosaurs are early because the database dates their formations to the Albian.
2. **Every late dinosaur sharing 69.1 to 66.04,** and four one-layer creatures at 77.9. This is the rule's middle-of-a-stage, not the animals.
3. **The records set aside.** The misfiled ones are listed in part 1. Every other one is in its kind's `_dates`.
4. **The five left out and orangutans.** Orangutans went in, so Apes holds only Humans and Orangutans.
5. **Brontosaurus:** a valid genus in the database, 148.95 to 146.15.
6. **Humans at 3.96 Ma.** The rule takes the middle of a whole-Pliocene layer for a fossil of about 2.4 Ma.
7. **The reading of "the second level"**, with Shells and Backbones as level 2.
8. **The near-now wording**, "to about 4,000 years ago", and that the end cannot be seen on the band, even at 10 My (picture 16).
9. **The 3 px floor.**
10. **The two sentences.**
11. **A focused family that is mostly empty.**
    - Tyrants spans 171 to 66 Ma for two creatures in the last 3 My.
    - Armoured spans 188 to 66 for Ankylosaurus at 69 to 66.
    - Apes spans 25 Ma to now for two kinds in the last 4 My.

    It is true: the family is old and the famous creatures are late. One answer is an early creature in each family. Another is letting a focus fit the children rather than the class. Both are for a later step.
12. **Three decimals under 10 Ma** in the panel: "7.615 Ma", "3.957 Ma", "1.677 Ma". The data could be rounded, or the panel could use fewer places.
13. **Tasmanian tigers will read 1937 in 2027.**
14. **Names inside ribbons:** only *Seaweeds*, as at step 5.
15. **The choices above.**

## Committed

Committed (`a2d4df93`) and pushed on Michael's word "Yes please commit and push step 6", 9 Dec, by path, these only:

- `cw-deploys/experiments/time-band.html`
- `cw-deploys/stories/band-life.json`
- `cw-deploys/MANIFEST.md`, this step's hunk only. The 16 Oct clear-out's hunks are another session's and stay uncommitted.
- `CWVault/00-BOARD.md`, this step's lines only
- `CWVault/Archive/Reports/Report-Time-Band-Bench-06.md`
- `CWVault/claude/Archive/Prompt-Build-Time-Band-Bench-06.md`
- `CWVault/claude/Archive/Prompt-Revise-Time-Band-Bench-06-01.md`
- `CWVault/Archive/Reports/Time-Band-Bench-06-Dec09/` (35 pictures, and `pbdb/` with its README)
