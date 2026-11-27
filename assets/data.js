/* Mary’s Journey Adventure — spaces, items, and picture credits */
window.MJ = window.MJ || {};

MJ.PLAYER_COLORS = [
  { id: "green", name: "Green", hex: "#2c6b4a" },
  { id: "rust", name: "Rust", hex: "#8a3a16" },
  { id: "sea", name: "Sea", hex: "#21565a" },
  { id: "gold", name: "Gold", hex: "#8a5a16" }
];

MJ.KIT = [
  { id: "clothes", name: "Dresses, apron, stockings and shoes", src: "assets/images/chest/clothes.jpg", alt: "A blue cotton dress, a brown cotton dress, a white apron, two pairs of knitted stockings and black shoes, laid on a wooden table.", caption: "Illustration. The two cotton dresses, white apron, stockings and black shoes packed in the chest." },
  { id: "bible-bag", name: "Bible, comb, soap and canvas bag", src: "assets/images/chest/bible-bag.jpg", alt: "A plain leather Bible, a wooden comb, a cake of soap on a cloth, and a canvas bag with a blank tag.", caption: "Illustration. The Bible, wooden comb, soap in cloth, and canvas bag." },
  { id: "needle-tin", name: "Needle and thread in a tin", src: "assets/images/chest/needle-tin.jpg", alt: "An open metal tin holding a needle and a coil of thread, with a wooden spool beside it.", caption: "Illustration. A needle and thread in a tin." },
  { id: "stone", name: "Shining stone", src: "assets/images/chest/stone.jpg", alt: "A small smooth shining grey-brown stone on a wooden table.", caption: "Illustration. The shining stone Mary picked up in the field at Mountmellick and later put in the chest." }
];

MJ.TREASURES = [
  { id: "star-knot", name: "Tom’s star knot", src: "assets/images/chest/star-knot.jpg", alt: "A small sailor’s rope knot tied in a star shape, lying on a wooden table.", caption: "Illustration. The star-shaped rope knot Tom tied for Mary’s chest." },
  { id: "stitch", name: "Mountmellick stitches", src: "assets/images/chest/stitch.jpg", alt: "A scrap of white cloth embroidered with a white flower and leaves, a needle resting on it, in front of the green chest.", caption: "Illustration. A cloth scrap with Mountmellick flower stitches." },
  { id: "orange-peel", name: "Orange peel", src: "assets/images/chest/orange-peel.jpg", alt: "A curly dried strip of orange peel coiled on a wooden table.", caption: "Illustration. The curly orange peel from Tenerife." },
  { id: "pebble", name: "Sydney pebble", src: "assets/images/chest/pebble.jpg", alt: "A small shiny grey harbour pebble on a wooden table.", caption: "Illustration. The shiny pebble Tom picked up from the dock in Sydney." },
  { id: "button", name: "Barracks button", src: "assets/images/chest/button.jpg", alt: "A tiny plain four-hole button on a wooden table.", caption: "Illustration. The tiny barracks button packed as a memory." },
  { id: "gum-leaf", name: "Gum leaf", src: "assets/images/chest/gum-leaf.jpg", alt: "A long curved eucalyptus gum leaf lying in front of the green chest.", caption: "Illustration. The gum leaf Mary added at Bellevue." },
  { id: "letters", name: "Letters from friends", src: "assets/images/chest/letters.jpg", alt: "Two folded letters on a table, one with a pressed gum leaf, the other with a plain wax seal, and the green chest behind them.", caption: "Illustration. Later letters from Ellie and Bridget. The letters themselves are imagined in the story." }
];

MJ.SPACES = [
  {
    id: 1,
    name: "Plymouth",
    subtitle: "Wave goodbye, 8 April 1850",
    kind: "start",
    images: [
      { src: "assets/images/spaces/plymouth.jpg", alt: "A crowded dockside farewell, with people waving up at an emigrant ship.", caption: "The Emigrant Ship (also called Good-Bye!), Charles Joseph Staniland, 1878. Public domain. This is a later painting of a farewell, not a picture of the Tippoo Saib." }
    ],
    story: "The Tippoo Saib left Plymouth on the eighth of April, 1850, packed with about 297 of us girls, some families, and a crew. I’d never seen the sea. I sat on my chest in a cold shed, smelling salt for the first time, and thought of Ma’s proverb.",
    choices: [
      { label: "Sit on your chest and wait", result: "You sit on the green chest while the ship is made ready. The Shadow Lord is there in your thoughts, but you hold the chest and wait." },
      { label: "Look out at the sea for the first time", result: "The air smells of salt. You have never seen the sea before. You hold the chest and look out, ready as you can be." }
    ],
    items: []
  },
  {
    id: 2,
    name: "Atlantic Storm",
    subtitle: "Help Ellie. Face the Shadow Lord",
    kind: "storm",
    images: [
      { src: "assets/images/spaces/atlantic-storm.jpg", alt: "A sailing ship heeling on a dark sea under a bright moon and heavy cloud.", caption: "Storm at Sea on a Moonlit Night, Ivan Aivazovsky, before 1866. Public domain. This is not a picture of the Tippoo Saib." }
    ],
    story: "Late one April night, a great storm screamed in, with waves taller than the deck. A crate fell, and you hear wee Ellie crying, trapped underneath. In the lightning the Shadow Lord is there, a dark shape like a cloak of night, eyes like cold stars, rising from the waves.",
    choices: [
      { label: "Crawl to Ellie and push the crate", result: "You crawl to her, the floor tilting, and push till the crate budges. Her arms cling to you. You stand and hold the treasure box high. “Ye’ll not have us, Lord of the Shadows!” It shrinks back into the mist." },
      { label: "Hold Ellie’s hand and hum Ma’s lullaby", result: "You hold Ellie’s hand, humming Ma’s lullaby: “Hush, love, the storm will pass.” Then you stand and hold the chest high. The Shadow Lord shrinks back into the mist." }
    ],
    after: "The next morning the storm has died. Dolphins break through the sea, leaping, and everyone cheers.",
    items: []
  },
  {
    id: 3,
    name: "Tenerife",
    subtitle: "Taste a sweet orange",
    kind: "stop",
    images: [
      { src: "assets/images/spaces/tenerife.jpg", alt: "A three-masted sailing ship on blue water, with a peaked island mountain in the distance.", caption: "A ship off Tenerife, John Fraser. Public domain. This is not a picture of the Tippoo Saib." }
    ],
    story: "In early May we reached Santa Cruz in Tenerife. The docks were warm, smelling of salt and sweet fruit. At a stall piled with oranges, the first bite was juicy and sweet — fruit we’d hardly tasted in the hungry years.",
    choices: [
      { label: "Share the extra orange with girls who are sick or sad", result: "You share the extra orange below decks. One of the girls is Kate, who misses her brother. Their smiles light the hold. You tuck a curly peel in your chest." },
      { label: "Taste it slowly and keep a peel", result: "Ellie squeals, “It’s so sweet!” Even quiet Bridget smiles. You tuck a curly peel in your chest, a bright scrap of Tenerife." }
    ],
    items: ["orange-peel"]
  },
  {
    id: 4,
    name: "At Sea",
    subtitle: "Comfort a friend",
    kind: "sea",
    images: [
      { src: "assets/images/spaces/at-sea.jpg", alt: "A three-masted merchant sailing ship on a wide blue ocean under a fair sky, with seabirds.", caption: "Illustration of a mid-nineteenth-century merchant sailing ship at sea. This is not a picture of the Tippoo Saib." }
    ],
    story: "Below decks the air is stuffy, and the ship’s rocking makes tummies wobble. When Ellie is sick, you hold her hand. Margaret teaches you a few Mountmellick stitches — flowers sewn pretty, a Quaker craft. Earlier in the voyage, after a scare in the rigging, Tom tied a small rope knot shaped like a star and handed it to you.",
    choices: [
      { label: "Hold Ellie’s hand", result: "You sit with Ellie and hum Ma’s lullaby. Bridget stays close, quiet as a mouse. You three stay together. You tuck Tom’s star knot in the chest, and keep working on a cloth scrap for the box." },
      { label: "Work on the cloth scrap", result: "You work on a cloth scrap of Mountmellick flowers, wanting it for your treasure box. You tuck it in beside Tom’s star knot." }
    ],
    items: ["star-knot", "stitch"]
  },
  {
    id: 5,
    name: "Cape Town",
    subtitle: "Laugh as Tom chases monkeys",
    kind: "stop",
    images: [
      { src: "assets/images/spaces/cape-town.jpg", alt: "A wide view of Table Bay, with the flat top of Table Mountain across the water and a small boat near the shore.", caption: "Table Bay, Thomas William Bowler. Public domain." }
    ],
    story: "In mid-June we reached Cape Town, where Table Mountain stood like a giant’s table, wrapped in a cloudy cloth. As we munched apples from the docks, Tom ran past, chasing a gang of small grey monkeys. One had snatched his new cap. “Oi, you little thieves!” he shouted, laughing.",
    choices: [
      { label: "Toss Tom an apple slice", result: "You toss him an apple slice, yelling, “Bribe ’em!” A monkey drops the cap to grab the treat. Tom scoops it up and bows. The hold later buzzes with giggles." },
      { label: "Laugh and cheer him on", result: "“Help me, ladies, or I’m cap-less again!” Tom cries. You laugh till your sides ache. He gets his cap back, and the hold buzzes with giggles." }
    ],
    items: []
  },
  {
    id: 6,
    name: "Indian Ocean",
    subtitle: "The ship rolls in rough water",
    kind: "storm",
    images: [
      { src: "assets/images/spaces/indian-ocean.jpg", alt: "A three-masted sailing ship heeling through rough grey-green waves under a rain squall, still underway.", caption: "Illustration of a merchant sailing ship rolling in rough water. This is not a picture of the Tippoo Saib, and it is not a record of a named storm." }
    ],
    story: "The sea goes on and on, and your chest goes with you. The ship rolls in rough water. The Shadow Lord tries to whisper about the unknown, but you think of Tom’s knot and your friends’ hugs.",
    choices: [
      { label: "Hold your chest close", result: "You grip the box and feel braver. The ship rolls, but it stays underway. You wait for calmer water." },
      { label: "Stand by the rail and watch the waves", result: "The deck tilts under your feet. You hold the rail with one hand and the chest with the other, and you wait for the water to ease." }
    ],
    items: []
  },
  {
    id: 7,
    name: "Sydney",
    subtitle: "Arrive 29–30 July 1850",
    kind: "stop",
    images: [
      { src: "assets/images/spaces/sydney.jpg", alt: "A wide view of Sydney Harbour and the town, painted from a bushy hillside, with ships on the water.", caption: "View of Sydney Harbour showing Sydney Cove, Conrad Martens. Public domain." },
      { src: "assets/images/spaces/hyde-park-barracks.jpg", alt: "A watercolour of Hyde Park Barracks, a long brick building behind a wall, under a pale sky.", caption: "Hyde Park Barracks, Sydney, watercolour, c. 1840–1850. State Library of New South Wales. Public domain." }
    ],
    story: "On the twenty-ninth and thirtieth of July, 1850, the Tippoo Saib came into Sydney Harbour. The water sparkled, and green hills hugged the shore. We had to stay on the ship about a week before we were allowed ashore. Then we were taken to Hyde Park Barracks. Tom helped with the heavy bags. At the barracks gate he tipped his cap and slipped you a shiny pebble from the dock. “For luck!” You never saw Tom again after that day at the gate.",
    choices: [
      { label: "Tuck the pebble in your chest", result: "You tuck the shiny pebble in your treasure box. Inside the barracks there is a hot meal — bread, mutton and peas. You walk in the courtyard with Ellie and Bridget, three friends ready for what comes next." },
      { label: "Wave goodbye to Tom", result: "You wave as Tom tips his cap at the gate. You tuck his pebble in the chest, and you do not see him again. Ellie, Bridget and you link arms in the courtyard." }
    ],
    items: ["pebble"]
  },
  {
    id: 8,
    name: "Moreton Bay",
    subtitle: "Travel on the Eagle, 2 September 1850",
    kind: "stop",
    images: [
      { src: "assets/images/spaces/eagle.jpg", alt: "A small coastal paddle steamer with a black smokestack, heading along a sandy and rocky shore, with seagulls in the sky.", caption: "Illustration of a mid-nineteenth-century coastal paddle steamer. This is not a portrait of the Eagle." },
      { src: "assets/images/spaces/moreton-bay.jpg", alt: "A pencil sketch of bush and distant peaked hills, looking toward the Glass House Mountains.", caption: "The Glass Houses, Moreton Bay, Conrad Martens, 1850. Public domain." }
    ],
    story: "You were at the barracks through August. On the second of September, 1850, you are one of fifteen girls sent north to Moreton Bay, where work is needed. Ellie and Bridget hug you tight, promising to write. You pack your treasure box, adding a tiny barracks button as a memory, and board the steamer Eagle. Aboriginal peoples had lived at Moreton Bay for tens of thousands of years, long before any of your ships arrived.",
    choices: [
      { label: "Hug your friends goodbye", result: "Ellie and Bridget hold you close. You board the Eagle with your chest and the little button. The deck hums under your feet as the steamer hugs the shore." },
      { label: "Stand by the rail of the Eagle", result: "The air smells of salt and coal. You stand by the rail, clutching your box, watching seagulls swoop, and you think of your friends’ hugs." }
    ],
    items: ["button"]
  },
  {
    id: 9,
    name: "Brisbane Valley",
    subtitle: "The road toward Wivenhoe",
    kind: "land",
    images: [
      { src: "assets/images/spaces/brisbane-valley.jpg", alt: "A dusty track winding through grassy plains and gum trees, with sheep in a paddock and blue hills in the distance.", caption: "Illustration of the road through the Brisbane Valley, toward Wivenhoe. This is not a photograph of a particular place." }
    ],
    story: "From Brisbane you are sent on into the Brisbane Valley. The road takes you past Ipswich and on toward Wivenhoe, through wide grass and gum trees, with sheep on the plains and strange birds calling.",
    choices: [
      { label: "Watch the land go by", result: "The plains are wide, and the birds sound new to you. Your chest stays close. Bellevue is not far now." },
      { label: "Keep your chest beside you", result: "You keep the box beside you on the road toward Wivenhoe. The work ahead is still unknown, but the land is open, and you are nearly there." }
    ],
    items: []
  },
  {
    id: 10,
    name: "Bellevue Station",
    short: "Bellevue",
    subtitle: "You have made it!",
    kind: "finish",
    images: [
      { src: "assets/images/spaces/bellevue.jpg", alt: "A modest timber hut at sunset, with a green chest on the verandah, a gum leaf on the step, a kookaburra on the roof, and sheep in the paddock.", caption: "Illustration of a modest 1850 sheep-station hut in the Brisbane Valley. This is not a picture of the later Bellevue Homestead." }
    ],
    story: "You go to Bellevue, a sheep station near Wivenhoe. Mrs Carter, who kept the house, welcomes you. “You’ll be our junior maid, Mary,” she says, and shows you a small room with a cot and a window facing the plains. That night, under a starry sky, you add a tiny gum leaf to your treasure box, a piece of this new land.",
    choices: [
      { label: "Add the gum leaf to your chest", result: "The Shadow Lord is quiet. You have new friends, Bellevue’s fields all round, and a happy home. Later, letters arrive from Ellie and Bridget. Bridget has pressed a gum leaf from her creek, a little gift for your chest." }
    ],
    items: ["gum-leaf", "letters"]
  }
];

MJ.PERIOD_CREDITS = [
  "The Emigrant Ship (also called Good-Bye!), Charles Joseph Staniland, 1878. Public domain. Used for Plymouth. This is not a picture of the Tippoo Saib.",
  "Storm at Sea on a Moonlit Night, Ivan Aivazovsky, before 1866. Public domain. Used for the Atlantic storm. This is not a picture of the Tippoo Saib.",
  "A ship off Tenerife, John Fraser. Public domain. Used for Tenerife. This is not a picture of the Tippoo Saib.",
  "Table Bay, Thomas William Bowler. Public domain. Used for Cape Town.",
  "View of Sydney Harbour showing Sydney Cove, Conrad Martens. Public domain. Used for the arrival at Sydney.",
  "Sydney Heads, ca. 1850, Conrad Martens. Public domain. A second harbour view, kept with the picture sources.",
  "Hyde Park Barracks, Sydney, watercolour, c. 1840–1850. State Library of New South Wales. Public domain.",
  "The Glass Houses, Moreton Bay, Conrad Martens, 1850. Public domain. Used with the Moreton Bay space."
];
