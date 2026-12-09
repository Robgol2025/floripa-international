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
};
