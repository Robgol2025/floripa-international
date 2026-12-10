// Placeholder photography from Unsplash (free license). Replace with our own drone footage.
const u = (id: string, w = 2000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: u("photo-1681157865251-2155d60882c0", 2400),
  beachFromHill: u("photo-1601826387819-231bf0c7d477"),
  boatsIsland: u("photo-1778332642782-90c3fcf235b0"),
  bridge: u("photo-1703877892944-a4e37e739de9"),
  cityAerial: u("photo-1611158241900-e0ca6a75d57e"),
  harbor: u("photo-1760019733816-1da78d747248"),
  beachSwim: u("photo-1669761151628-20999598357a"),
  rock: u("photo-1597477342927-b48412305e45"),
  cityWater: u("photo-1597857473639-c505b753bb25"),
};

// Placeholder home photography for the real estate mock-up (Unsplash, free license).
export const homes = {
  villaPool: u("photo-1613490493576-7fde63acd811"),
  modernExterior: u("photo-1600596542815-ffad4c1539a9"),
  exteriorDusk: u("photo-1600585154340-be6161a56a0c"),
  livingOpen: u("photo-1600607687939-ce8a6c25118c"),
  livingBright: u("photo-1600566753190-17f0baa2a6c3"),
  livingSofa: u("photo-1600210492486-724fe5c67fb0"),
  whiteHouse: u("photo-1600047509807-ba8f99d2cdde"),
  glassHouse: u("photo-1512917774080-9991f1c4c750"),
  suburbanHouse: u("photo-1580587771525-78b9dba3b914"),
  gardenHouse: u("photo-1564013799919-ab600027ffc6"),
  kitchen: u("photo-1600607687644-c7171b42498f"),
  livingWarm: u("photo-1600566752355-35792bedcfea"),
  poolDeck: u("photo-1600585154526-990dced4db0d"),
  bedroom: u("photo-1616594039964-ae9021a400a0"),
  bathroom: u("photo-1584622650111-993a426fbf0a"),
};

// Extra lifestyle placeholders (Unsplash, free license).
export const lifestyle = {
  tennis: u("photo-1554068865-24cecd4e34b8"),
  yogaSunset: u("photo-1544367567-0f2fcb009e0b"),
  yogaBeach: u("photo-1760774714285-61ff516f86c5"),
  meditationBeach: u("photo-1775169726139-82f78b87b8a4"),
  meditationCliff: u("photo-1512438248247-f0f2a5a8b7f0"),
  massage: u("photo-1544161515-4ab6ce6db874"),
  therapy: u("photo-1758273240403-052b3c99f636"),
  doctor: u("photo-1758691462878-6edc3d3da1be"),
  fruits: u("photo-1760705186373-f0fccf98b88c"),
  oysters: u("photo-1777274124929-c3a170ada31a"),
  fish: u("photo-1611214774777-3d997a9d0e35"),
  trainer: u("photo-1571019614242-c5c5dee9f50b"),
  jet: u("photo-1474302770737-173ee21bab63"),
  driver: u("photo-1449965408869-eaa3f722e40d"),
  familyBeach: u("photo-1475503572774-15a45e5d60b9"),
  chef: u("photo-1653233797467-1a528819fd4f"),
  dining: u("photo-1414235077428-338989a2e8c0"),
  surf: u("photo-1502933691298-84fc14542831"),
  sailing: u("photo-1526761122248-c31c93f8b2b9"),
  payment: u("photo-1556740720-776b84291f8e"),
  cleaning: u("photo-1758273238415-01ec03d9ef27"),
  passport: u("photo-1553697388-94e804e2f0f6"),
  coworking: u("photo-1522202176988-66273c2fd55f"),
  classroom: u("photo-1567057420215-0afa9aa9253a"),
  carCoast: u("photo-1660030070192-660f963400ad"),
};
