// Sports & outdoors content. Photos: Unsplash (free license), placeholders until our own drone footage.
const u = (id: string, w = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const sportImages = {
  hero: u("photo-1564499504739-bc4fc2ae8cba", 2400), // kites over a turquoise lagoon, aerial
  surf: u("photo-1688263638788-fa120d93bbc3"),
  surfSunset: u("photo-1513569143478-b38b2c0ef97f"),
  kite: u("photo-1690681200064-0302728b3572"),
  wing: u("photo-1730134427101-ec7982a3d773"),
  windsurf: u("photo-1619507845851-1ada1136b795"),
  sailing: u("photo-1777456404471-619ccaa5ded6"),
  sailingDay: u("photo-1540946485063-a40da27545f8"),
  boat: u("photo-1593351415075-3bac9f45c877"),
  boatIsland: u("photo-1787080768869-f89e99d23bc7"),
  hiking: u("photo-1629667765018-bad9531094b4"),
  hikingView: u("photo-1693643449752-2a7b36c4513c"),
  mtb: u("photo-1562861894-0918c74b6448"),
  triathlon: u("photo-1658748721978-68fc04f3739b"),
  triathlonBike: u("photo-1660717328578-12f11e8473bf"),
  paragliding: u("photo-1667559770381-8c08f1b2e502"),
  sup: u("photo-1601283261983-543e77949437"),
  tennis: u("photo-1499510318569-1a3d67dc3976"),
  tennisClay: u("photo-1554068865-24cecd4e34b8"),
  training: u("photo-1608138278561-4b1ade407411"),
  boards: u("photo-1586996292898-71f4036c4e07"),
  boardsBeach: u("photo-1603041809369-5924edc8507c"),
  // Florianópolis photos (from Unsplash searches tagged Florianópolis / Campeche)
  islandSurfer: u("photo-1788543632028-5d66f2448589"),
  islandSurfBeach: u("photo-1687783313981-8a016dc28ed4"),
  islandWaves: u("photo-1706822065934-f0e058f25075"),
  islandGreenWave: u("photo-1638644447679-60d208ae5875"),
  islandHilltop: u("photo-1601826387819-231bf0c7d477"),
  islandHikers: u("photo-1632061684058-ff0c4bd4040d"),
  islandCliff: u("photo-1559006191-877075a16269"),
  islandDunes: u("photo-1650217503628-138093352eb4"),
  islandTrailView: u("photo-1643389028838-9110b1c69822"),
  islandCove: u("photo-1705418260041-4df6b0c9354a"),
  islandTurquoise: u("photo-1669759629223-1fbb4a7b903d"),
  islandDusk: u("photo-1667323567051-1a04b9a23609"),
  kiteSunset: u("photo-1627068477565-3a66d5f76d5e"),
  kiteSun: u("photo-1519399224017-87a75eb50df9"),
  kiteRiders: u("photo-1758052005560-b0cd06ea63c9"),
};

export type Sport = {
  slug: string;
  name: string;
  line: string; // one-line promise
  img: string;
  alt: string;
  intro: string;
  spots: { n: string; d: string }[];
  season: string;
  best: number[]; // best months, 1-12
  good: number[]; // also good
  level: string;
  gear: string;
  cta: string;
  partner: string; // sponsored slot label
  gallery?: string[]; // extra photos shown under the main one
};

export const sports: Sport[] = [
  {
    slug: "surf",
    name: "Surf",
    line: "Twenty-odd breaks on one island, and the south has the best of them.",
    img: sportImages.islandSurfer,
    alt: "Surfer in the air off a wave on the island",
    gallery: [sportImages.islandSurfBeach, sportImages.islandWaves, sportImages.islandGreenWave],
    intro:
      "Florianópolis is Brazil's surf capital in the south. The open east and south coast catches every swell from the Antarctic, so there is almost always a beach that works. We match the beach to your level and the day's swell, and send a coach who knows the sandbanks.",
    spots: [
      { n: "Campeche", d: "Right-hand barrels on a south swell, with Ilha do Campeche behind. For experienced surfers." },
      { n: "Morro das Pedras", d: "Consistent beach break with long rights, quieter than the famous beaches." },
      { n: "Joaquina", d: "The classic: dunes, contests and powerful peaks on a south or east swell." },
      { n: "Praia Mole", d: "Lefts and rights for every level, working almost all year." },
      { n: "Matadeiro & Armação", d: "Wild, sheltered corners when the south wind blows." },
      { n: "Barra da Lagoa", d: "Gentle waves by the canal, ideal for first lessons and children." },
    ],
    season: "Biggest swells April to September. Summer brings smaller, warmer waves for learning. Water around 17 °C in winter (4/3 wetsuit) and 23 °C in summer.",
    best: [4, 5, 6, 7, 8, 9],
    good: [3, 10, 11],
    level: "First lesson to expert",
    gear: "Soft-tops to performance boards and wetsuits, waiting at your beach.",
    cta: "Book a surf coach",
    partner: "Featured surf school",
  },
  {
    slug: "kitesurf",
    name: "Kitesurf",
    line: "Flat water, steady north-east wind and a sunset session most afternoons.",
    img: sportImages.kite,
    alt: "Kitesurfer over turquoise water",
    gallery: [sportImages.kiteSunset, sportImages.kiteSun, sportImages.kiteRiders],
    intro:
      "From September to March the north-east wind fills in almost every afternoon. The Lagoa da Conceição gives flat, warm water five minutes from the best homes in the south and east, and the ocean beaches are there when you want waves.",
    spots: [
      { n: "Lagoa da Conceição", d: "Flat water and the island's kite schools along the lagoon shore. The place to learn and to ride after work." },
      { n: "Daniela & Pontal", d: "Flat water at the river mouth in the north, good on a south wind." },
      { n: "Ibiraquera", d: "Brazil's famous flat-water lagoon, 90 minutes south. A perfect day trip with a driver." },
    ],
    season: "North-east wind September to March, strongest October to January in the afternoon. South-wind fronts bring sessions in winter too.",
    best: [10, 11, 12, 1],
    good: [9, 2, 3],
    level: "IKO lessons to freestyle",
    gear: "Kites, boards, harness and wetsuit, rigged and waiting on the beach.",
    cta: "Book a kite lesson",
    partner: "Featured kite school",
  },
  {
    slug: "wing-windsurf",
    name: "Wing foil & windsurf",
    line: "Fly above the lagoon in eight knots.",
    img: sportImages.wing,
    alt: "Wing foiler riding a turquoise sea",
    intro:
      "Wing foiling has taken over the Lagoa: it needs less wind than a kite and less space than a sail. Windsurf has been at home here for decades, with schools and rental on the lagoon shore.",
    spots: [
      { n: "Lagoa da Conceição", d: "The island's windsurf and wing hub, with flat water and a reliable afternoon breeze." },
      { n: "Jurerê & the North Bay", d: "Calm water on light days, ideal for foil lessons." },
      { n: "Daniela", d: "Shallow, flat and safe for progression." },
    ],
    season: "Same wind as kite: September to March is prime. Foil works on lighter days all year.",
    best: [10, 11, 12, 1],
    good: [9, 2, 3, 4],
    level: "Beginner to advanced",
    gear: "Wings, foil boards, sails and helmets, sized for you.",
    cta: "Book a wing lesson",
    partner: "Featured wing & windsurf centre",
  },
  {
    slug: "sailing",
    name: "Sailing",
    line: "The calm North Bay, an 18th-century fortress and lunch at the oyster farms.",
    img: sportImages.sailing,
    alt: "Sailing yacht on deep blue water",
    intro:
      "The bays between the island and the mainland are protected and warm, made for sailing. Charter a yacht with a skipper for the day, learn on a dinghy at the yacht club, or join a regatta crew.",
    spots: [
      { n: "North Bay (Baía Norte)", d: "From Jurerê, Cacupé or Santo Antônio de Lisboa to the Anhatomirim fortress and its dolphins." },
      { n: "South Bay (Baía Sul)", d: "Quiet water to Ribeirão da Ilha and the oyster farms, lunch on the water." },
      { n: "Arvoredo", d: "Open-sea day sail to the marine reserve island, with snorkelling in clear water." },
    ],
    season: "Year-round. November to April gives the warmest, longest days; winter brings crisp, steady breezes.",
    best: [11, 12, 1, 2, 3, 4],
    good: [5, 9, 10],
    level: "Guest on board to regatta crew",
    gear: "Yachts with skipper, dinghies and lessons at the yacht clubs.",
    cta: "Charter a yacht",
    partner: "Featured charter",
  },
  {
    slug: "boats",
    name: "Boats on the Lagoa",
    line: "A speedboat, the lagoon at golden hour and dinner where no road arrives.",
    img: sportImages.boatIsland,
    alt: "Motor yacht by a green island",
    intro:
      "Rent a lancha with a skipper from the Lagoa da Conceição marinas and the island opens up: Costa da Lagoa restaurants reachable only by water, a swim in the middle of the lagoon, and from the ocean side, the crystal water of Ilha do Campeche.",
    spots: [
      { n: "Lagoa da Conceição", d: "Marinas for speedboats and pontoons, Costa da Lagoa restaurants and the waterfall trail." },
      { n: "Ilha do Campeche", d: "Turquoise water, snorkel trails and rock art. Daily visitors are limited in summer, so we book ahead." },
      { n: "Jurerê & Canasvieiras", d: "Day trips in the North Bay to Anhatomirim, Ratones and the beach clubs." },
    ],
    season: "December to April for swimming stops; the lagoon is beautiful in every month.",
    best: [12, 1, 2, 3],
    good: [11, 4, 10],
    level: "Just bring sunscreen",
    gear: "Speedboats and yachts with skipper, fuel and an ice box, ready at the marina.",
    cta: "Book a boat",
    partner: "Featured marina",
  },
  {
    slug: "hiking",
    name: "Hiking",
    line: "Trails to beaches you can only reach on foot.",
    img: sportImages.islandHikers,
    alt: "Hikers on the rocks above the sea on the island",
    gallery: [sportImages.islandHilltop, sportImages.islandCliff, sportImages.islandDunes],
    intro:
      "Almost half the island is protected land. The best beaches in the south are at the end of a trail, and a guide turns a walk into a story about the island: whales, fortresses, fishermen and the Ilha da Magia legends.",
    spots: [
      { n: "Lagoinha do Leste", d: "The island's most beautiful hidden beach. About 1.5 hours from Pântano do Sul or over the ridge from Matadeiro." },
      { n: "Naufragados", d: "The southern tip: Atlantic forest, a lighthouse and an old fortress. About 45 minutes each way." },
      { n: "Costa da Lagoa", d: "Along the lagoon shore to the waterfall and the seafood restaurants, back by water taxi." },
      { n: "Galheta & Praia Mole", d: "Fifteen minutes over the rocks from Praia Mole to a wild beach." },
      { n: "Joaquina dunes", d: "Huge white dunes, sunrise walks and sandboarding." },
    ],
    season: "April to November is cool and clear. In summer, go at sunrise and finish with a swim.",
    best: [4, 5, 6, 7, 8, 9, 10],
    good: [3, 11],
    level: "Easy walks to full-day treks",
    gear: "Guide, transport to the trailhead and a boat pick-up where there is one.",
    cta: "Book a guided hike",
    partner: "Featured trail guide",
  },
  {
    slug: "mountain-bike",
    name: "Mountain bike",
    line: "Pine forest, dunes and Atlantic forest singletrack, minutes from home.",
    img: sportImages.mtb,
    alt: "Mountain biker on a red-dirt forest trail",
    intro:
      "The island has more than a hundred mapped trails, from flowing forest singletrack to technical climbs with the ocean below. Ride with a local guide who knows which trails are dry after rain.",
    spots: [
      { n: "Rio Vermelho State Park", d: "Pine forest and sandy trails behind the east coast beaches." },
      { n: "Lagoa do Peri", d: "Atlantic forest around the freshwater lagoon in the south." },
      { n: "Maciço da Costeira", d: "Central hills with technical climbs and views of both bays." },
      { n: "Serra do Tabuleiro", d: "The mainland mountains, for big days out with a support car." },
    ],
    season: "Year-round. April to November is drier and cooler; summer rides start early.",
    best: [4, 5, 6, 7, 8, 9, 10],
    good: [3, 11],
    level: "Gravel rides to enduro",
    gear: "Trail and e-mountain bikes, helmets and a guide, delivered to your door.",
    cta: "Book a ride",
    partner: "Featured bike shop",
  },
  {
    slug: "triathlon",
    name: "Triathlon & endurance",
    line: "Home of IRONMAN Brasil for more than twenty years.",
    img: sportImages.triathlon,
    alt: "Open-water swimmers in a triathlon",
    intro:
      "Every year, athletes from more than forty countries race IRONMAN Brasil in Jurerê: 3.8 km swim, 180 km bike, 42.2 km run, with World Championship slots. The 70.3 comes back in October. The island is a year-round training camp for swimmers, cyclists and runners.",
    spots: [
      { n: "IRONMAN Brasil · late May", d: "Full distance from Praia de Jurerê. The 2026 edition, the 24th, was on 31 May." },
      { n: "IRONMAN 70.3 · October", d: "Half distance, also in Jurerê. The 2026 race was on 18 October." },
      { n: "Training on the island", d: "Open-water swims in the calm North Bay, long rides on the SC-401 and the coast, runs on Campeche beach and the Beira-Mar promenade." },
    ],
    season: "Training all year. Race weeks in late May and October book out early: we secure the house near the start.",
    best: [5, 10],
    good: [3, 4, 9],
    level: "First sprint to Kona qualifier",
    gear: "Coaches, bike fit, triathlon bike rental and bike transport for race week.",
    cta: "Plan race week",
    partner: "Featured coach or bike fit",
  },
  {
    slug: "paragliding",
    name: "Paragliding",
    line: "Take off above Praia Mole, land on the sand.",
    img: sportImages.paragliding,
    alt: "Paraglider above a beach and breaking waves",
    intro:
      "Tandem flights from the Praia Mole hill give you the lagoon, the dunes and the open Atlantic in one view, with a soft landing on the beach. Pilots also fly from Morro do Queimado on the mainland when the island's wind is wrong.",
    spots: [
      { n: "Praia Mole ramp", d: "The classic island flight, over the lagoon road and down to the beach." },
      { n: "Morro do Queimado", d: "About 25 km from the city, a mountain site that flies most of the year." },
    ],
    season: "Best November to April, on north-east, east, south-east or south winds.",
    best: [11, 12, 1, 2, 3, 4],
    good: [5, 10],
    level: "No experience needed (tandem)",
    gear: "Certified tandem pilots, video of your flight included.",
    cta: "Book a tandem flight",
    partner: "Featured flight school",
  },
  {
    slug: "sup",
    name: "Stand-up paddle & kayak",
    line: "The lagoon at sunrise, before anyone else is up.",
    img: sportImages.sup,
    alt: "Stand-up paddler at sunrise",
    intro:
      "The easiest way onto the water, and the most beautiful at dawn. Paddle the Lagoa da Conceição, the freshwater Lagoa do Peri, or the canal at Barra da Lagoa out to the sea.",
    spots: [
      { n: "Lagoa da Conceição", d: "Glassy water at sunrise and sunset, with the dunes behind." },
      { n: "Lagoa do Peri", d: "Freshwater lake in a nature park in the south, quiet and green." },
      { n: "Barra da Lagoa canal", d: "From the canal to the sea and the natural pools." },
    ],
    season: "All year; warmest from November to April.",
    best: [11, 12, 1, 2, 3, 4],
    good: [5, 6, 7, 8, 9, 10],
    level: "Everyone, children included",
    gear: "Boards, kayaks and life jackets delivered to the shore.",
    cta: "Book a paddle",
    partner: "Featured rental",
  },
  {
    slug: "tennis-training",
    name: "Tennis, beach tennis & training",
    line: "A private coach on your court, at the club or on the sand.",
    img: sportImages.tennis,
    alt: "Tennis court among green trees",
    intro:
      "Clay courts at the island's clubs and resorts, beach tennis on the sand at sunset (Brazil's favourite new game), and personal trainers who come to your home or meet you on the beach. We book the court and the coach, in your language.",
    spots: [
      { n: "Private tennis", d: "Coaches for adults and children on clay or hard courts, at the clubs or at your home." },
      { n: "Beach tennis & padel", d: "Courts on the beach and in the neighbourhoods, games with locals any evening." },
      { n: "Personal training", d: "Functional training on the beach, runs at Campeche at dawn, strength at home." },
    ],
    season: "All year. Mornings and late afternoons in summer.",
    best: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    good: [],
    level: "All levels, all ages",
    gear: "Rackets, balls and court time arranged by the concierge.",
    cta: "Book a coach",
    partner: "Featured club or coach",
  },
];

export const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
export const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
