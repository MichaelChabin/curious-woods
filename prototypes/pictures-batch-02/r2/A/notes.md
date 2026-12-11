# Round 2, share A: notes (written as I go)

## period-big-cells (Gaoyuzhuang ribbons)

Paper: Shixing Zhu, Maoyan Zhu, Andrew Knoll, Zongjun Yin, Fangchen Zhao, Shufen Sun, Yuangen Qu, Min Shi, Huan Liu, "Decimetre-scale multicellular eukaryotes from the 1.56-billion-year-old Gaoyuzhuang Formation in North China", Nature Communications 7:11500 (2016), doi:10.1038/ncomms11500, PMC4873660.
Licence (from the paper's own XML, Europe PMC fullTextXML): "This work is licensed under a Creative Commons Attribution 4.0 International License" (https://creativecommons.org/licenses/by/4.0/). (Copyright line: Nature Publishing Group 2016.) No third-party credit line on Fig. 3.

Candidate 1: Fig. 3, "Macroscopic fossils from the Gaoyuzhuang Formation."
- Source page: https://www.nature.com/articles/ncomms11500 (Fig. 3); PMC https://pmc.ncbi.nlm.nih.gov/articles/PMC4873660/
- File: https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fncomms11500/MediaObjects/41467_2016_Article_BFncomms11500_Fig3_HTML.jpg
- Size 946 x 1005 (largest found; PMC's copy is 788 x 837). UNDER the 1,200 floor; no larger version found.
- Caption (paper): (a) linear fossil without either end + tongue-shaped fragment, Qg98017; (b) linear + tongue-shaped with longitudinal striations, Qg20011; (c,d) cuneate, 07kg1332, Qg20017; (e) oblong with possible holdfast; (f) cuneate with holdfast; (g) linear fossil without either end. Scale bars 5 cm (a,b,g; a cm ruler is in the photo), 20 mm (c), 40 mm (d), 5 mm (e,f).
- Local: r2/A/period-big-cells--zhu2016-fig3.jpg
- Looked at whole: real slabs, photographs of the specimens; panel a shows a long dark ribbon beside a 5 cm ruler; panel g a ribbon running the slab's length beside a 5 cm ruler. Fig. 2 b,c are field photographs of the fossil shale near Yamenzi Village, Hebei (agrees with "the hills of Hebei").
- Agreement: same formation, same paper as the More's scene, 1.56 Ga, Hebei (Yanshan area). The ribbons in the figure are shown broken ("without preservation of either end"); the paper's maximum of 30 cm is from the measured set, not necessarily these panels. Caption must not say these panels are 30 cm.

## period-molten, zircon (in progress)

CL candidate: Monika A. Kusiak, Richard Wirth, Simon A. Wilde, Robert T. Pidgeon, "Metallic lead (Pb) nanospheres discovered in Hadean and Eoarchean zircon crystals at Jack Hills", Scientific Reports 13 (2023), doi:10.1038/s41598-023-27843-6, PMC9845240.
- Licence (paper's XML): "Open Access This article is licensed under a Creative Commons Attribution 4.0 International License" (CC BY 4.0). No third-party credit on Fig. 1.
- Fig. 1: "Cathodoluminescence (CL) images of Jack Hills detrital zircon grains from the W74 site used in this study", with SIMS U-Pb ages (Ma) and FIB foil cut sites (white rectangles).
- File: https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fs41598-023-27843-6/MediaObjects/41598_2023_27843_Fig1_HTML.png ; 1649 x 1928 PNG; SHA-1 cb31985666ab20d88a8f47c963e26b9a1fe10415
- Local: r2/A/period-molten--jackhills-CL-scirep2023-fig1.png
- Looked at whole: seven grains in CL, grey growth bands clear, 50 um scale bar; heavily labelled (ages, foil numbers, arrows, white rectangles; C108/C142 show TEM damage). Oldest spot shown 4298 Ma (Grain 57, discordant); oldest concordant 4152 Ma (Grain 128). None is the 4.4 Ga grain of Blue Earth / Wilde 2001. A crop of one grain (e.g. Grain 57 or Grain 30) would be cleaner; crop -> credit ", cropped".
- Agreement: Jack Hills grains, Hadean ages (over 4 Ga) -> "tiny crystals of zircon" from the Molten stretch, real. The caption must give ages the paper gives for that grain, not 4.4.

## period-molten, painting (in progress)

Commons API rate-limited ("You are making too many requests") from ~10:25; queued slowly.
NASA Image Library (images-api.nasa.gov) searches: "magma ocean", "early Earth", "Hadean", "young Earth Moon": no NASA painting of a global magma ocean found. NASA SVS search: nothing.
Candidate (partial fit): GSFC_20171208_Archive_e000888 "BENNU'S JOURNEY - Early Earth".
- Page: https://images.nasa.gov/details/GSFC_20171208_Archive_e000888
- File: https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000888/GSFC_20171208_Archive_e000888~orig.jpg ; 5760 x 2160
- Description (NASA record): "This is an artist's concept of the young Earth being bombarded by asteroids. Scientists think these impacts could have delivered significant amounts of organic matter and water to Earth. Image Credit: NASA's Goddard Space Flight Center Conceptual Image Lab". NASA in-house studio (civil servants and contractors of the CI Lab); NASA media-use policy (generally not copyrighted). No individual artist named in the record.
- Local: r2/A/period-molten--nasa-gsfc-bennu-early-earth.jpg
- Looked at whole: dark rocky crust with lava pools and a glowing volcano, storm clouds, three meteors streaking in. NO global magma ocean, NO Moon. It shows the later Molten stretch (solid crust, "rocks from space kept falling"), not the opening scene ("nowhere to stand"). Partial fit only.
Also seen and not usable: Simone Marchi/SwRI early Earth (EurekAlert, usage "per NASA and SwRI requirements", not free); Earth Observatory 6664 (Landsat view of the Strelley Pool Chert area, not the mounds; noted for Oceans).

## period-molten, zircon: the Commons BSE file

NOTE on tools: Python urllib fails SSL on this machine (CERTIFICATE_VERIFY_FAILED); commons.wikimedia.org/w/api.php is rate-limiting the shared IP. Working route: en.wikipedia.org/w/api.php imageinfo (returns the Commons file's extmetadata) and api.wikimedia.org/core/v1/commons (search, page source, history), fetched with curl.

File:Jack Hills detrital zircons BSE micrographs.jpg
- Page: https://commons.wikimedia.org/wiki/File:Jack_Hills_detrital_zircons_BSE_micrographs.jpg
- URL: https://upload.wikimedia.org/wikipedia/commons/0/0a/Jack_Hills_detrital_zircons_BSE_micrographs.jpg ; 886 x 1129 (UNDER 1,200); SHA-1 a57d4d26baf7aecdfd07870ca6a3fe73dd096e8c
- Licence (extmetadata): "Public domain", tag {{PD-USGov-NASA}}. Artist: "Original work: Aaron Cavosie, John Valley; Extracted and re-arranged by Gretarsson". Credit: File:Detrital zircons BSE micrographs NAI 2014 Annual Science Report.jpg.
- Description: BSE micrograph of detrital zircons from the Archaean metasediments of the Jack Hills; upper grain rounded, lower faceted. No ages given.
- History: uploaded 31 Aug 2019 by Gretarsson; moved 8 Sep 2019 from "...detritial..." (spelling only). Source file: File:Detrital zircons BSE micrographs NAI 2014 Annual Science Report.jpg (801 x 517, SHA-1 597a1c151dfa490982809c38ce1cafeeab440d74), credit "Project 3A: Searching for Ancient Impact Events Through Detrital Shocked Zircons. 2014 Annual Science Report, NASA Astrobiology Institute"; panels C and D are Jack Hills.
- DOUBT: Cavosie and Valley were University of Wisconsin researchers in a NASA-funded NAI team, not NASA employees; a grantee's figure in a NASA report is not automatically a US-government work. The PD-USGov-NASA tag is of the doubtful kind. Also under size and no ages (cannot say Hadean). Rank below the Sci. Rep. CL figure.

## period-molten, painting: Commons

File:Hadean.png (Tim Bertelink)
- Page: https://commons.wikimedia.org/wiki/File:Hadean.png ; URL https://upload.wikimedia.org/wikipedia/commons/0/03/Hadean.png ; 2092 x 1124; SHA-1 8049f1480dda7e066f5281727546593092af1866
- Licence: CC BY-SA 4.0 ({{self|cc-by-sa-4.0}}); author Tim Bertelink (User:Triangulum); source "own"; 2016-05-21. Not NASA.
- History: uploaded 20 May 2016 by Triangulum, two re-uploads (colour correction; smoke of right volcano, 17 Oct 2016). A {{Factual accuracy}} tag was added 2 Dec 2024 by Prototyperspective (the "confusingly large Moon") and removed 17 Sep 2025 with an explanatory note citing an initial lunar distance of 3.8 Earth radii.
- Local: r2/A/period-molten--bertelink-hadean.png
- Looked at whole: dark crust cracked with glowing lava, erupting volcanoes, lightning, meteors, and an enormous glowing orange Moon filling about a third of the sky. A solid crust with lava, not a sea of melted rock; the Moon drawn molten and far larger than "fifteen or twenty times wider". Looks like a digital photo-composite; whether any element is borrowed is not stated (source "own").
- Agreement: shows the close Moon and "rocks from space"; disagrees in scale of the Moon and in showing ground to stand on.

File:Hadean planet.jpg (User:Jeancarlosptino), 4850 x 4000, CC BY-SA 4.0, derivative of File:Planeta de lava.png ("Cropped, add lava to the Moon and remove the atmosphere"), category "Artist's impressions of lava planets"; SHA-1 f917ed40d6d63e39479c93718ae49af3fbbe5dd2. Download throttled (upload.wikimedia returned HTML); not looked at yet.
Other Commons early-Earth art seen (metadata only, not downloaded):
- File:Early earth (artist's concept).jpg: Public domain, Artist "NASA", Credit "astrobiology20141006-full.jpg archived from the original... SSERVI", 1275 x 1650, SHA-1 4e11de682553f8abb277eb80dc8425eb949fe819; "beach, an ocean, a rocky landmass, an erupting volcano, fork lightning, and a meteor" -> the later sea, not the magma ocean; painter unnamed; NASA authorship not traced.
- File:Early Earth.jpg: CC BY-SA 3.0, Anynobody / Hike395 derivative, AI-upscaled, 1080 px: under size, from space. Out.
- File:Hadean planet.jpg / File:Planeta de lava.png (Jeancarlosptino): a generic lava exoplanet repurposed; out.
- File:Lava planet 1.png (Merikanto): exoplanet; out.
NASA image library further searches ("giant impact Moon formation", "molten Earth", "Theia", "young Earth", "primordial Earth"): nothing. CONCLUSION so far: no free NASA painting of the magma ocean with the Moon found.

## period-oceans (Strelley Pool stromatolites)

Outcrop at Strelley Pool: none found on Commons. Searches (api.wikimedia.org core search): "Strelley Pool", "Strelley Pool Chert", "Strelley Pool Formation stromatolite", "Trendall stromatolite", "Pilbara stromatolite", "Strelley". Only Category:Strelley Pool Formation files: museum specimens, one Landsat view, and the Houston exhibit. NASA's Earth Observatory 6664 is the Landsat view (File:Strelley Pool formation.jpg, PD NASA, 5412 x 5412) - not the mounds.

Candidate C (outcrop, site unnamed): PIA23551 "Researching Outback Stromatolites", NASA/JPL-Caltech, 19 Aug 2019.
- Page: https://science.nasa.gov/photojournal/researching-outback-stromatolites ; Commons copy File:PIA23551-MarsRover-OldEarthFossilsStudied-20190819.jpg (Commons flags "Files with no machine-readable license"; category PD NASA)
- File: https://assets.science.nasa.gov/content/dam/science/psd/photojournal/pia/pia23/pia23551/PIA23551.jpg ; 4032 x 3024 ; SHA-1 71fb947990f6a21edc26bb83c1bf4813209bbd6f (same as Commons)
- Caption: "Scientists from NASA's Mars 2020 and ESA's ExoMars projects study stromatolites, the oldest confirmed fossilized lifeforms on Earth, in the Pilbara region of North West Australia." Credit NASA/JPL-Caltech. The photojournal page states no usage terms beyond the credit (JPL/NASA policy generally allows use with credit).
- Local: r2/A/period-oceans--nasa-jpl-PIA23551-pilbara-stromatolites.jpg
- Looked at: about twenty scientists crowd a red rocky hillside; the stromatolites are not distinguishable; the site is not named (trip led by Martin Van Kranendonk; sources do not name Strelley Pool vs Dresser/North Pole). NOT usable as "the mounds at Strelley Pool".

Candidate A (specimen): James St. John, Cranbrook Institute of Science specimen, photo 5 of 5.
- Page: https://commons.wikimedia.org/wiki/File:Stromatolite_(Strelley_Pool_Formation,_Paleoarchean,_3.35-3.46_Ga;_East_Strelley_Greenstone_Belt,_Pilbara_Craton,_Western_Australia)_5_(17372575815).jpg
- File: https://upload.wikimedia.org/wikipedia/commons/b/b5/Stromatolite_%28Strelley_Pool_Formation%2C_Paleoarchean%2C_3.35-3.46_Ga%3B_East_Strelley_Greenstone_Belt%2C_Pilbara_Craton%2C_Western_Australia%29_5_%2817372575815%29.jpg
- 3740 x 2599; SHA-1 b37224e2fc92d887713cee2f95f79fc64fac72a4 (local matches)
- Licence: CC BY 2.0 ({{cc-by-2.0}}, FlickreviewR passed 2015-05-06 at Flickr 17372575815). Artist: James St. John. Credit: Flickr title.
- Description: "Stromatolite from the Precambrian of Australia. (Cranbrook Institute of Science collection, Bloomfield Hills, Michigan, USA)". "Stratigraphy: stromatolitic-chert member, Strelley Pool Formation, middle to lower Paleoarchean, 3.35 to 3.46 Ga. Locality: East Strelley Greenstone Belt, Pilbara Craton, Western Australia." Original specimen (no cast mentioned). Photographer's own photo of a 3-D object in a museum; uploaded from his Flickr by Natuur12; no rename.
- Local: r2/A/period-oceans--stjohn-cranbrook-5.jpg
- Looked at whole: a cut slab, stacked wavy and cone-shaped laminae in cream, tan and grey, with a white quartz/chert patch lower right; no scale in frame. Real thing: a piece of the Strelley Pool Formation's stromatolitic chert, about 3.4 Ga. Not "at Strelley Pool" itself (locality is the East Strelley Greenstone Belt, which is where Strelley Pool lies; the exact outcrop not given). Caption: "a slab of the mounds' layers, from the Strelley Pool rocks, now in a museum in Michigan".
Candidate A2: photo 3 of the same specimen (same Cranbrook text), 3659 x 2404, SHA-1 5827b075716c46c748473de9021908db64d14509, r2/A/period-oceans--stjohn-cranbrook-3.jpg; near-identical view, slightly tighter.
Also on Commons, metadata only (downloads throttled):
- File:Stromatolithe Paléoarchéen - MNHT.PAL.2009.10.1.jpg: Didier Descouens, CC BY-SA 4.0, own work, 5185 x 3655, SHA-1 5dbf16997168c4cc1d4d35b7dbb1cc7de9d7e3ce; Muséum de Toulouse, inventory MNHT.PAL.2009.10.1; "Locality: Strelley Pool Chert (SPC) (Pilbara Craton)"; featured picture; black background. Photographer's own photo of a 3-D specimen.
- File:Silicified stromatolite (...)(15177778617).jpg: James St. John, CC BY 2.0, 1353 x 1242, SHA-1 fcdabe7c389c9207945cf45bd79a9eeb85674a8e; faulted, cut and polished slice 10.5 cm across; "stromatolitic-chert member, Strelley Pool Formation". Museum not named in the first 900 chars.
- File:Stromatolite, Proterozoic, Strelly Pool Formation, Pibara... Houston Museum of Natural Science - DSC01359.JPG: Daderot, CC0, 4136 x 2757, SHA-1 c7d767143b61516096792b2266f7b100da7fee5c; exhibit photo; the museum label as transcribed says "Proterozoic" (wrong era for the SPF) - a label to distrust.
- St. John photos 1, 2, 4 (Cranbrook, same specimen or set): 2385x2095, 3319x1925, 2938x2112.
- Toulouse specimen looked at (960 px Commons thumbnail): a polished slab, layered yellow and dark grey domes and cones with a white vein, black background, 1 cm scale bar printed lower right. Strong candidate (scale bar, clean). Full file download throttled (HTTP 429) - fetch https://upload.wikimedia.org/wikipedia/commons/8/8a/Stromatolithe_Pal%C3%A9oarch%C3%A9en_-_MNHT.PAL.2009.10.1.jpg later and check SHA-1 5dbf16997168c4cc1d4d35b7dbb1cc7de9d7e3ce. Page text: own work by Didier Descouens (Archaeodontosaurus), {{self|cc-by-sa-4.0}}, {{museum:Muséum de Toulouse}}, taken 30 Jul 2011, Projet Phoebus; Featured, Quality and Valued image; uploaded 30 Jul 2011 by Archaeodontosaurus, no rename. Locality "Strelley Pool Chert (SPC) (Pilbara Craton)"; age given as Paleoarchean 3600-3200 Ma (no member or site within the formation).
- St. John silicified slice (thumb seen): grey and cream flat-to-wavy layers, slab 10.5 cm; less mound-like.
- Houston (thumb seen): yellow wavy laminae on a museum shelf; museum label says "Proterozoic" - wrong.

## period-oxygen (Joffre Gorge)

Category:Joffre Gorge holds 9 files (Commons category API); plus File:Joffre Falls.jpg. All looked at as 960 px thumbnails (sheet).
Candidate A: File:Joffre Gorge, Karijini National Park.jpg, Graeme Churchard.
- Page: https://commons.wikimedia.org/wiki/File:Joffre_Gorge,_Karijini_National_Park.jpg
- URL: https://upload.wikimedia.org/wikipedia/commons/5/5a/Joffre_Gorge%2C_Karijini_National_Park.jpg ; 4288 x 2848 ; SHA-1 c0b042daaeaaec1095bb4cfea758fa54fd687919 (local matches)
- Licence: CC BY 2.0 ({{cc-by-2.0}}, flickrreview passed 2014-01-30, Flickr 10628885144). Author: Graeme Churchard from Bristol, UK. Credit line in data: "Joffre Gorge Uploaded by PDTillman". Date 2013-08-18. Coordinates -22.390241, 118.268716 (Joffre Gorge; matches Iktoh's lookout coordinates). Uploaded by File Upload Bot for PDTillman; no rename.
- Local: r2/A/period-oxygen--churchard-joffre-gorge.jpg
- Looked at whole (960 thumb and full): from the gorge floor by a green pool; both walls are stacked thin horizontal beds, hundreds of them, dark red with greyer beds near the base; a person standing bottom right for scale. The bands read as layers clearly; the "grey and white" bands are not distinct at this distance - mostly red-brown.
- Agreement: Joffre Gorge, Karijini, the striped walls; age not in the file (the More's 2.46 is from Lantink 2022 on the Joffre Member).
Candidate B: File:Joffre Gorge.jpg, Iktoh, CC BY-SA 4.0 ({{self|cc-by-sa-4.0}}, Wiki Loves Earth 2021 Australia), 5568 x 3712, SHA-1 34dc6d2a14c3d34feb48d82f814a4b8aa1017350, 2 Oct 2018, from the Joffre Falls lookout at sunset: whole gorge, layered walls, pool; bands visible but small. Not downloaded full (throttled); thumb seen.
Others: Warren Poole (CC BY-SA 4.0, 2160 x 3840, view from the top, deep shadow); Muliany (CC BY-SA 4.0, 2448 x 3264, stepped blocks, bands weak); Phil Whitehouse (CC BY 2.0, 2048 x 1536, Joffre Falls, layered amphitheatre, bands visible); Loomhigh223555 Joffre Falls (CC0, 4080 x 3072, dim); Brian Schaller A162/A224 (FAL, 1024 px, too small); TalShiar Joffre Falls (600 px).

Close-up of banded iron from the same rocks (only if the gorge photos are not close enough):
Candidate C1: File:Banded iron formation Dales Gorge.jpg, Graeme Churchard.
- Page: https://commons.wikimedia.org/wiki/File:Banded_iron_formation_Dales_Gorge.jpg ; URL https://upload.wikimedia.org/wikipedia/commons/2/25/Banded_iron_formation_Dales_Gorge.jpg ; 4288 x 2848 ; SHA-1 c70305484ed82ded7bad273c5090818ac3837af7 (local matches)
- CC BY 2.0 (flickrreview passed 2014-01-30, Flickr 12116315164); "Banded Iron Formation at the Fortescue Falls", 15 Aug 2013, coordinates -22.477612, 118.550583 (Fortescue Falls, Dales Gorge, Karijini). Not Joffre Gorge: Dales Gorge Member, the older member of the same Hamersley Group (Brockman Iron Formation), 25 km east.
- Local: r2/A/period-oxygen--churchard-dales-gorge-bif-closeup.jpg
- Looked at: a ledge of rock in red, reddish-brown, grey-blue and pale bands, about a metre of section, grass for scale. Shows "reddish-brown bands between grey and white" well.
Candidate C2: File:Banded Iron Formation of Hamersley Range DSCN2938.jpg, USGS (Astrogeology Science Center), {{PD-USGov-USGS}}, 2048 x 1536, SHA-1 892cd2d891f3531a88ba9f02509d84521619adf0, source https://www.usgs.gov/media/images/banded-iron-formation-hamersley-range ; "Jim Crowley (USGS) searching for life on Mars using Mars analogs in Australia", 11 Sep 2007. Thumb seen: tightly folded red and grey BIF wall with three people. Site not named beyond "Hamersley Range" (the folds look like Hamersley Gorge, unconfirmed). Full download throttled.
Others: Geomartin's Dales Gorge Formation photos are near Pannawonica (west Pilbara, not Karijini) - "Deformed BIFDales Gorge.JPG" says "in Dales Gorge" (CC BY-SA 4.0, 3072 x 2304, folded bands with a coin), location ambiguous.

## period-big-cells: the Commons genus PNGs

All four are drawings by a Commons user, not from Zhu 2016: File:Tuanshanzia linearis.png (977 x 1902), File:Tuanshanzia fasciaria.png (211 x 394), File:Grandilingulata qianxiensis.png (312 x 545), File:Proterotainia sp..png (300 x 456); each CC BY-SA 4.0, Artist "Tourmaline Ctenacanth", Credit "Own work", described as "A reconstruction of ... reconstructed here as an archaeplastid", Nov-Dec 2024. SHA-1s: 65d1c1a902f1baa729a12901f0f0b7366a25a75e, 214cf4f9c7d9b41ab13907bea1d7c068108bc0b8, 4673b6843352974fb73818e7432a0d07943f6ae0, 22c2031e7db021f49f9230cd881cf0a4f20f8428. Reconstructions, unchecked; not the fossils. Not downloaded.
Zhu 2016 Fig. 2 b,c are field photographs of the fossil-bearing shale near Yamenzi Village, Hebei (same CC BY 4.0) - not downloaded; a second picture only if wanted.

## Files on disk at end of round (r2/A)
period-big-cells--zhu2016-fig3.jpg (946x1005, under floor)
period-molten--jackhills-CL-scirep2023-fig1.png (1649x1928)
period-molten--bertelink-hadean.png (2092x1124)
period-molten--nasa-gsfc-bennu-early-earth.jpg (5760x2160)
period-oceans--stjohn-cranbrook-5.jpg (3740x2599), period-oceans--stjohn-cranbrook-3.jpg (3659x2404)
period-oceans--toulouse-MNHT.PAL.2009.10.1--thumb1920.jpg (Commons 1920 px thumbnail; full file 5185x3655 throttled, SHA-1 of the full not checked)
period-oceans--nasa-jpl-PIA23551-pilbara-stromatolites.jpg (4032x3024)
period-oxygen--churchard-joffre-gorge.jpg (4288x2848)
period-oxygen--churchard-dales-gorge-bif-closeup.jpg (4288x2848)
Contact sheet looked at: all of the above, plus 960 px thumbs of the six Joffre files and seven close-up/specimen files.
