# PBDB records for step 6: Mammals and the dinosaur creatures

Fetched: 2026-12-09 18:05:55 UTC (see `fetched-at.txt`), with curl. There are 95 names, and each was fetched in four ways.

Credit: the Paleobiology Database, paleobiodb.org (data service 1.2), CC BY 4.0. On the band, every kind dated from these files carries the source line "the Paleobiology Database (paleobiodb.org, data service 1.2, CC BY 4.0), fetched 9 Dec 2026", and its panel says *Dates: the Paleobiology Database.*

## The four files for a name

For each name `N`, with `B = https://paleobiodb.org/data1.2`:

- `N.json` comes from `B/taxa/single.json?name=N&show=app,attr&vocab=pbdb`. It holds what the database calls N: the accepted name, the rank, and the first and last appearance (`firstapp_max_ma` and so on).
- `occs-N-oldest.json` comes from `B/occs/list.json?base_name=N&order=max_ma.desc&limit=12&show=strat,loc&vocab=pbdb`. It holds the twelve records whose layer reaches furthest back.
- `occs-N-youngest.json` uses the same query with `order=max_ma.asc`. It holds the twelve records whose layer is youngest.
- `occs-N-surest.json` uses the same query with `order=min_ma.desc`. It holds the twelve records whose layer is surely oldest, which sorts out the records with very wide layers.

Exceptions:

- `Proboscidea-mammals.json` and `Proboscidea-list.json` were fetched with `base_id=txn:43230`. The name alone finds an insect genus of the same name.
- `occs-Albertosaurus-all.json` holds every Albertosaurus record.

## The rule used on the band

- A kind begins at the middle of the oldest sound record's layer, `(max_ma + min_ma) / 2`.
- It ends at the middle of the youngest record's layer.
- If the youngest layer reaches 66 Ma, the end is 66.04, the store's asteroid.
- A living kind runs to now.
- An end close to now keeps the list's date (mammoths, mastodons, sabre-tooths, ground sloths, glyptodonts, Tasmanian tigers).
- Records are set aside when they are doubtful (`?`, `cf.`, `aff.`), misfiled, or have a layer so wide it says nothing. Each kind's `_dates` names what was set aside and why.

These are the oldest and youngest fossils in the database, not when a kind began or ended.
