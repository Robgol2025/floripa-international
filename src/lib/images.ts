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
