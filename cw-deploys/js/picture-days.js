// The first thirty pictures, in the order she meets them.
// id is permanent: kept pictures are remembered by it. Never rename one.
// door: "colours" | "closer" | "map" | "time" | "" (looking is enough)
// year: for a time door, the year the Time Lab opens at (minus for BCE)
// event: the id of this picture's event in stories/deep-time-events.json, where it has a place on Earth
//   and a date. "See it in the world." opens the Time Lab with that event open (Michael, 25 Dec 2026).
//   The picture events are written in CWVault/claude/Events-Pictures-01.md.
// when: an exact date's years ago are worked out afresh by js/picture-today.js; the figure here only
//   shows the form. An "about" figure is shown as written.
window.CW_DAYS = [
{id:"moon-slice", title:"A slice of the Moon", when:"Brought to Earth in 1969 (57 years ago)", door:"colours",
 alt:"A thin slice of Moon rock in polarised light, a patchwork of blue, gold and purple crystals",
 text:["This is a piece of the Moon, cut so thin that light shines through it. The slice is thinner than a hair. An astronaut on Apollo 12 picked up the rock and carried it home.",
 "The rock is not these colours. In your hand it would be dark grey. The colours appear when the slice sits between two filters, the kind used in some sunglasses. Each crystal bends the light its own way, so each crystal gets its own colour. Turn the slice a little and every colour changes."],
 credit:"NASA, Johnson Space Center, photograph S70-20954"},

{id:"blue-hippo", event:"blue-hippo", year:-1900, title:"A blue hippo", when:"Made in Egypt about 1900 BCE (about 3,900 years ago)", door:"time",
 alt:"A small bright blue hippopotamus painted with river plants",
 text:["This hippo is about as long as a pencil. It is made of ground-up sand, shaped and baked until the surface turned to blue glass. The plants painted on its sides are the river plants a real hippo would stand among.",
 "It was found in a tomb, and three of its legs had been snapped off. That was done on purpose. A hippo is a dangerous animal, and the people who buried it did not want it running loose in the next world. The legs you see were mended at the museum."],
 credit:"The Metropolitan Museum of Art, New York, Gift of Edward S. Harkness, 1917"},

{id:"earth-going-down", title:"Earth going down", when:"Photographed on 6 April 2026 (eight months ago)", door:"",
 alt:"Earth setting behind the grey edge of the Moon",
 text:["The grey ground is the Moon. The blue curve behind it is Earth. Four astronauts took this picture as their spacecraft passed around the far side of the Moon. They were the first people to travel there in more than fifty years.",
 "From where they were, Earth was sinking behind the Moon's edge, the way the Sun sinks at the end of a day. Everyone you know is on that blue curve."],
 credit:"NASA, photograph art002e021278"},

{id:"durer-rhinoceros", event:"durers-rhinoceros", title:"A rhinoceros drawn by a man who never saw one", when:"Printed by Albrecht Dürer in 1515 (511 years ago)", door:"closer",
 alt:"Dürer's woodcut of a rhinoceros covered in armour plates",
 text:["In 1515 a rhinoceros arrived in Portugal by ship from India. Nobody in Europe had seen one for more than a thousand years. Albrecht Dürer lived far away in Germany. All he had was a letter describing the animal and a rough sketch.",
 "So he worked it out. He gave it plates like a suit of armour, with rivets along the edges, scaly legs, and a small extra horn on its shoulders. Much of it is wrong. For the next two hundred years this was still the picture people in Europe thought of when they heard the word rhinoceros."],
 credit:"The Metropolitan Museum of Art, New York, Gift of Junius Spencer Morgan, 1919"},

{id:"eye-in-the-desert", event:"eye-of-the-sahara", title:"An eye in the desert", when:"Photographed on 11 January 2001 (25 years ago)", door:"map",
 alt:"Rings of rock in the Sahara seen from a satellite",
 text:["These rings are in the Sahara desert, in a country called Mauritania. They are about 40 kilometres across. From the ground you can't tell they are there. People noticed the shape only when they began to fly high above it.",
 "It looks like the mark of something that fell from the sky. It isn't. A dome of rock swelled up from below, and wind and water wore its top away. What is left is the rock's layers, cut across like the rings of a sliced onion. The colours are not the ones your eyes would see. The satellite sees kinds of light that we can't."],
 credit:"NASA, Goddard Space Flight Center, Landsat 7, USGS"},

{id:"painted-bedroom", event:"painted-bedroom", year:-45, title:"A bedroom with painted walls", when:"Painted about 50 to 40 BCE (about 2,070 years ago)", door:"time",
 alt:"A Roman bedroom whose walls are painted with columns, balconies and a hillside town",
 text:["This is a bedroom from a house near Pompeii, in Italy. The walls are flat. The columns, the balconies and the town climbing the hill are all paint. The painter wanted the owner to wake up and feel that the walls had gone.",
 "About 120 years after the room was painted, the volcano Vesuvius buried the house in ash. The ash kept the colours in the dark for 1,800 years."],
 credit:"The Metropolitan Museum of Art, New York, Rogers Fund, 1903"},

{id:"room-you-could-hold", event:"thorne-room", title:"A room you could hold", when:"Built about 1937 (about 90 years ago)", door:"closer",
 alt:"A miniature English great hall with carved wood and a patterned ceiling",
 text:["This looks like the great hall of an English house from the time of Queen Elizabeth I. It is a model. Everything in it is one twelfth of its real size. The suits of armour by the wall are about as tall as your hand.",
 "Narcissa Thorne of Chicago planned 68 rooms like this one, and craftsmen built them for her. The carved wood is really carved. The tiny rugs were really stitched, by hand, with a needle."],
 credit:"The Art Institute of Chicago, Gift of Mrs. James Ward Thorne"},

{id:"wheat-field-cypresses", event:"wheat-and-cypresses", title:"Wheat Field with Cypresses", when:"Painted by Vincent van Gogh in 1889 (137 years ago)", door:"closer",
 alt:"Van Gogh's Wheat Field with Cypresses",
 text:["Van Gogh painted this in summer, in the south of France. Nothing in it holds still. The wheat leans, the clouds roll, and the tall dark trees, called cypresses, twist like flames.",
 "He put the paint on so thick that it stands up from the canvas in ridges. In every stroke you can see which way his brush was moving. He liked the picture enough to paint it twice more."],
 credit:"The Metropolitan Museum of Art, New York, Purchase, The Annenberg Foundation Gift, 1993"},

{id:"sea-from-space", event:"gotland-bloom", title:"The sea, from space", when:"Photographed on 13 July 2005 (21 years ago)", door:"map",
 alt:"The island of Gotland from space, surrounded by green and blue swirls in the sea",
 text:["The brown shape is Gotland, an island in the Baltic Sea. It is more than 100 kilometres long. A satellite called Landsat 7 took the picture from about 700 kilometres up.",
 "The green swirls are alive. They are made of floating plants, each too small to see. In summer there are so many that they colour the sea, and the currents stir them like cream in coffee. Nobody painted the swirls. The water did."],
 credit:"USGS, NASA, Landsat 7"},

{id:"astrolabe", event:"mashhad-astrolabe", title:"A map of the sky that fits in your hand", when:"Made by Muhammad Zaman in 1654 or 1655 (about 370 years ago)", door:"",
 alt:"A brass astrolabe",
 text:["This brass disc is called an astrolabe. It was made in the city of Mashhad, in Iran. The curly plate on the front is a map of the sky. Each small point on it stands for one bright star, and the plate turns the way the sky turns.",
 "Hold it up by the ring, sight along it to a star, and it tells you how high that star is. Set the plate to match, and now it can tell you the time of night. The maker was proud of his trade. The last part of his full name, al-Asturlabi, means the astrolabe maker."],
 credit:"The Metropolitan Museum of Art, New York, Harris Brisbane Dick Fund, 1963"},

{id:"leonardo-bear", event:"leonardos-bear", title:"Leonardo's bear", when:"Drawn by Leonardo da Vinci about 1483 (about 540 years ago)", door:"closer",
 alt:"Leonardo's faint drawing of a walking bear",
 text:["The whole sheet is about the size of a postcard. Leonardo drew on it with a point of silver, not a pencil. Silver leaves a thin grey line, and the line can't be rubbed out.",
 "Look at the front paw. He drew it again, larger, in the lower corner, to get the claws right. Leonardo wanted to know how a thing was built before he believed his drawing of it."],
 credit:"The Metropolitan Museum of Art, New York, Robert Lehman Collection, 1975"},

{id:"saturn-sun-behind", title:"Saturn, with the Sun behind it", when:"Photographed on 19 July 2013 (13 years ago)", door:"",
 alt:"Saturn dark against its glowing rings",
 text:["A spacecraft called Cassini flew into Saturn's shadow and looked back. The planet is dark because the Sun is hidden right behind it. The rings glow because sunlight is shining through them, the way it shines through dust in a room.",
 "Earth is in this picture. It is a pale dot below the rings on the right, about 1,400 million kilometres away. People were told beforehand when the picture would be taken. Thousands of them went outside, looked up and waved."],
 credit:"NASA, JPL-Caltech, Space Science Institute, photograph PIA17172"},

{id:"unicorn-garden", event:"unicorn-tapestry", title:"The unicorn in the garden", when:"Woven about 1500 (about 525 years ago)", door:"closer",
 alt:"A tapestry of a white unicorn inside a round fence among flowers",
 text:["This is not a painting. It is cloth, taller than a door, woven one thread at a time from wool, silk and threads wrapped in silver. The weavers worked from the back and could see only a small part at once.",
 "The red marks on the unicorn look like blood. They are juice, dripping from the fruit in the tree above him. The fence is low and the chain is loose. He could leave if he wanted to. People who know plants have gone over the flowers and named most of them."],
 credit:"The Metropolitan Museum of Art, New York, The Cloisters, Gift of John D. Rockefeller Jr., 1937"},

{id:"merian-beetle", event:"merian-in-suriname", title:"A beetle on a flower", when:"Painted by Maria Sibylla Merian in 1693 (333 years ago)", door:"colours",
 alt:"Merian's watercolour of two flowering stems with a red beetle",
 text:["Maria Sibylla Merian began keeping caterpillars when she was thirteen. She fed them, watched them, and painted what they turned into. In her day many people believed that insects simply grew out of mud. She knew better, because she had watched.",
 "She painted this on vellum, which is calfskin scraped very thin and smooth. Find the red beetle. Six years after she made this picture, when she was 52, she sailed across the Atlantic Ocean to South America to paint the insects there."],
 credit:"The Metropolitan Museum of Art, New York, Purchase, Guy Wildenstein Gift, 2012"},

{id:"moon-footprint", event:"footprints-on-the-moon", title:"A footprint on the Moon", when:"Photographed on 20 July 1969 (57 years ago)", door:"",
 alt:"A bootprint in grey Moon dust",
 text:["Buzz Aldrin was one of the first two people to walk on the Moon. He pressed his boot into the ground and took this picture of the mark. He did it on purpose. Scientists back on Earth wanted to know how firm the Moon's dust was.",
 "There is no wind on the Moon and no rain. Nothing has come along to smooth the footprint away. It is very likely still there, looking just like this."],
 credit:"NASA, Apollo 11, photograph AS11-40-5877"},

{id:"harp-player", event:"harp-player", year:-2750, title:"The harp player", when:"Carved about 2750 BCE (about 4,800 years ago)", door:"time",
 alt:"A small white marble figure seated and playing a harp",
 text:["A man sits on a chair and plays a harp. He is carved from one piece of white marble, and he is about as tall as a ruler. He comes from a group of small islands in the sea near Greece.",
 "The people who made him had no iron and no steel. They shaped the marble by grinding it with harder stones and sand, a little at a time. Nobody knows his name, or the carver's, or what the music sounded like. He is one of the oldest pictures of a musician that we have."],
 credit:"The Metropolitan Museum of Art, New York, Rogers Fund, 1947"},

{id:"stradivari-violin", event:"stradivari-violin", title:"A violin by Stradivari", when:"Made by Antonio Stradivari in 1711 (315 years ago)", door:"",
 alt:"A violin by Stradivari",
 text:["Antonio Stradivari made violins in the town of Cremona, in Italy, for about seventy years. The front of this one is spruce and the back is maple. There is no metal in the body at all. It is held together with glue.",
 "About 600 of his instruments still exist, and many are still played. People have measured them, X-rayed them and tested the varnish, trying to learn why they sound the way they do. They still don't agree."],
 credit:"The Metropolitan Museum of Art, New York, Bequest of Annie Bolton Matthews Bryant, 1933"},

{id:"lena-delta", event:"lena-delta", title:"A river reaches the sea", when:"Photographed on 27 July 2000 (26 years ago)", door:"map",
 alt:"The Lena river delta from space, branching like a tree",
 text:["The Lena is a river in Siberia, 4,400 kilometres long. Here it reaches the Arctic Ocean. The land is so flat that the river can't keep to one path. It splits into hundreds of smaller streams, and they split again.",
 "A tree's branches look like this. So do the veins in a leaf and the blood vessels in your hand. For more than half of every year, all of this is frozen solid. The colours are not the ones your eyes would see. The satellite sees kinds of light that we can't."],
 credit:"NASA, Goddard Space Flight Center, Landsat 7, USGS"},

{id:"kings-mother", event:"queen-idia", title:"The king's mother", when:"Carved about 1520 (about 500 years ago)", door:"closer",
 alt:"An ivory mask of a woman's face with a crown of tiny heads",
 text:["This face is carved from the tusk of an elephant. It is a portrait of Idia, the mother of a king of Benin, a kingdom in West Africa. Her son wore it at his side on important days, so that she was with him.",
 "Look at her crown. It is a row of tiny heads with long hair and beards. They are Portuguese sailors, who had begun to arrive in Benin by ship. Between them are mudfish, which can live in water and on land. Both were creatures that crossed from one world into another."],
 credit:"The Metropolitan Museum of Art, New York, The Michael C. Rockefeller Memorial Collection, Gift of Nelson A. Rockefeller, 1972"},

{id:"muybridge-horse", event:"galloping-horse", title:"A horse, one moment at a time", when:"Photographed by Eadweard Muybridge about 1885 (about 140 years ago)", door:"",
 alt:"Rows of photographs of a horse and rider galloping",
 text:["A galloping horse moves too fast for your eyes to follow. For hundreds of years painters guessed where its legs went, and they guessed wrong. Eadweard Muybridge set up a row of cameras beside a track. Each one took its picture a moment after the one before.",
 "Read the top two rows from left to right. In some of the pictures all four hooves are off the ground at once, and they are tucked under the horse, not stretched out. Nobody had been sure of that. There were no films yet. Pictures like these are where films came from."],
 credit:"The Metropolitan Museum of Art, New York, Rogers Fund, transferred from the Library"},

{id:"night-shining-white", event:"night-shining-white", year:750, title:"Night-Shining White", when:"Painted by Han Gan about 750 (about 1,280 years ago)", door:"time",
 alt:"An ink painting of a white horse tied to a post, surrounded by red seals",
 text:["Night-Shining White was the favourite horse of an emperor of China. Han Gan painted him tied to a post and not liking it. His eye is wide, his nostrils are open and his hooves are dancing. The whole horse is made with black ink and a brush.",
 "The red stamps were not part of the painting. Each one is the mark of someone who owned it, or loved it, and wanted to say so. They have been added, one by one, for more than a thousand years."],
 credit:"The Metropolitan Museum of Art, New York, Purchase, The Dillon Fund Gift, 1977"},

{id:"frost-on-mars", title:"Frost on Mars", when:"Photographed on 8 September 2022 (4 years ago)", door:"",
 alt:"Dark dunes on Mars with pale frost between them",
 text:["These are sand dunes on Mars, seen from a spacecraft circling the planet. Wind pushes them slowly across the ground, the way it pushes dunes on Earth. The pale crust between them, and the bright streaks, are winter frost.",
 "While the frost lasts, the sand grains are stuck in place and the dunes stop. In spring the frost goes and they move on. The camera's colours have been made stronger than your eyes would see them."],
 credit:"NASA, JPL-Caltech, University of Arizona, photograph PIA26517"},

{id:"harvesters", event:"the-harvesters", title:"The Harvesters", when:"Painted by Pieter Bruegel in 1565 (461 years ago)", door:"closer",
 alt:"Bruegel's The Harvesters",
 text:["It is late summer and the wheat is being cut. Some people are still working. Some are eating under a tree, and one man has fallen fast asleep. In Bruegel's time, painters were mostly paid to paint kings, saints and rich families. He painted farm workers having lunch.",
 "Now look far away. There are people swimming in a pond, a cart on a road, a village, and ships in a bay. He painted all of it on a panel made of oak boards. It was one of six pictures, one for each part of the year. Five still exist."],
 credit:"The Metropolitan Museum of Art, New York, Rogers Fund, 1919"},

{id:"tile-wall", event:"isfahan-tile-wall", title:"A wall made of cut tiles", when:"Made in Isfahan, Iran, in 1354 or 1355 (about 670 years ago)", door:"colours",
 alt:"A tall arched niche covered in blue, white and gold cut tile",
 text:["This stood in the wall of a school in the city of Isfahan. It is taller than a room, and nothing on it is painted. Every bit of colour is its own small piece of baked tile, cut to shape by hand and fitted against the next, like a jigsaw puzzle with thousands of pieces.",
 "The white lines around the edge are writing, in Arabic. The stars and the many-sided shapes fit together with no gaps. The people who planned it did so with a compass and a straight edge."],
 credit:"The Metropolitan Museum of Art, New York, Harris Brisbane Dick Fund, 1939"},

{id:"floating-free", title:"Floating free", when:"Photographed on 7 February 1984 (42 years ago)", door:"",
 alt:"A tiny astronaut alone in black space above the Earth",
 text:["The small white figure is a man. His name was Bruce McCandless, and nothing is holding him. No rope ties him to his spacecraft. He is about 100 metres from it, farther than anyone had ever gone alone.",
 "On his back is a chair-shaped pack that puffs out little jets of gas. That is how he steered, and how he got home. He looks as if he is hanging still. He and the spacecraft are both circling Earth at about 28,000 kilometres an hour."],
 credit:"NASA, Johnson Space Center, photograph S84-27031"},

{id:"steel-and-gold", event:"greenwich-armour", title:"A suit of steel and gold", when:"Made in Greenwich, England, in 1586 (440 years ago)", door:"closer",
 alt:"A suit of dark steel armour patterned in gold",
 text:["This armour was made for George Clifford, who fought in tournaments as the champion of Queen Elizabeth I. It is steel, heated until it turned deep blue, with patterns in gold. It weighs about 27 kilograms, as much as a big dog.",
 "Look closely at the gold. There are roses, lilies, and pairs of the letter E set back to back. E is for Elizabeth. The suit came with spare parts, so that he could change pieces for different kinds of contest."],
 credit:"The Metropolitan Museum of Art, New York, Munsey Fund, 1932"},

{id:"sky-on-a-horse", event:"clockwork-sky", title:"The sky on a horse's back", when:"Made by Gerhard Emmoser in 1579 (447 years ago)", door:"",
 alt:"A silver globe of the stars carried on the back of a winged horse",
 text:["The silver ball is a map of the stars, with the star pictures cut into its surface: a bear, a swan, a hunter. A winged horse carries it. The whole thing was made in Vienna for an emperor who loved clocks and stars.",
 "Inside the ball is clockwork. When it was wound, the ball turned by itself, once a day, keeping time with the real sky. On a cloudy night the emperor could look at his table and know which stars were overhead."],
 credit:"The Metropolitan Museum of Art, New York, Gift of J. Pierpont Morgan, 1917"},

{id:"southern-lights", title:"The southern lights, from above", when:"Photographed on 13 April 2020 (6 years ago)", door:"",
 alt:"A green aurora above the blue edge of the Earth",
 text:["An astronaut took this from the International Space Station, about 400 kilometres up, while it was over the Indian Ocean. The thin blue line is the air we breathe, seen from the side. The green glow above it is called an aurora.",
 "An aurora begins at the Sun. The Sun throws out tiny bits of matter all the time. When they strike the top of Earth's air, the air glows. People near the North and South Poles look up to see it. The astronauts look across at it, or down."],
 credit:"NASA, photograph iss062e148363"},

{id:"childs-bath", event:"the-childs-bath", title:"The Child's Bath", when:"Painted by Mary Cassatt in 1893 (133 years ago)", door:"colours",
 alt:"Cassatt's The Child's Bath",
 text:["Nothing much is happening here. A child's feet are being washed. Both of them are looking down at the water, and so are you, because the painter has put you high up, looking down on the scene.",
 "Mary Cassatt was an American who lived in Paris. She loved prints from Japan, with their flat patterns and odd points of view, and you can see it here. Count the patterns: the striped dress, the rug, the wallpaper, the painted jug. Each one is different, and they all get along."],
 credit:"The Art Institute of Chicago, Robert A. Waller Fund"},

{id:"temple-that-moved", event:"temple-of-dendur", title:"A temple that moved", when:"Built about 2,000 years ago", door:"map",
 alt:"The Temple of Dendur inside the museum",
 text:["This temple stood beside the River Nile in Egypt for about 2,000 years. In the 1960s Egypt built a great dam across the river, and the water behind it began to rise. The temple was going to be drowned.",
 "So it was taken apart. There were 642 blocks of stone, and each one was numbered. Egypt gave the temple to the United States as a present. The blocks crossed the ocean by ship and were put back together inside a museum in New York, in a room with a wall of glass."],
 credit:"The Metropolitan Museum of Art, New York, Given to the United States by Egypt in 1965 and awarded to The Metropolitan Museum of Art in 1967"}
];
