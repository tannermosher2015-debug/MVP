/** Site maps, aerials and floor plans, shared by /maps and the complex pages. */
export type MapImg = {
  src: string;
  w: number;
  h: number;
  /** What "enlarge" opens, when the full-detail version isn't the displayed file. */
  full?: string;
  /** Overrides the default caption noun (also used as the alt text). */
  label?: string;
};
export type Complex = {
  name: string;
  area: string;
  note: string;
  map: MapImg;
  aerial?: MapImg;
  floorplan?: MapImg;
};

export const complexes: Complex[] = [
  {
    name: "Molokai Shores",
    area: "Kaunakakai · South Shore",
    note: "Oceanfront condominium resort steps from town.",
    map: { src: "/images/maps/molokai-shores-map.png", w: 506, h: 767 },
    aerial: { src: "/images/maps/molokai-shores-aerial.jpeg", w: 1280, h: 688 },
    floorplan: { src: "/images/maps/molokai-shores-floorplan.png", w: 418, h: 325 },
  },
  {
    name: "Wavecrest",
    area: "East End",
    note: "Oceanfront garden condominiums on the lush east end.",
    map: { src: "/images/maps/wavecrest-map.png", w: 656, h: 548 },
    aerial: { src: "/images/maps/wavecrest-aerial.jpg", w: 2000, h: 866 },
    floorplan: { src: "/images/maps/wavecrest-floorplan.png", w: 319, h: 373 },
  },
  {
    name: "Ke Nani Kai",
    area: "Maunaloa · West End",
    note: "Resort condominiums by Kepuhi Beach and the west-end golf links.",
    map: { src: "/images/maps/ke-nani-kai-map.png", w: 500, h: 674 },
    aerial: { src: "/images/maps/ke-nani-kai-aerial.jpg", w: 2000, h: 813 },
    floorplan: { src: "/images/maps/ke-nani-kai-floorplan.png", w: 345, h: 571 },
  },
  {
    name: "Paniolo Hale",
    area: "Maunaloa · West End",
    note: "Beautiful townhomes nestled in the trees.",
    map: { src: "/images/maps/paniolo-hale-map.png", w: 618, h: 370 },
    aerial: { src: "/images/maps/paniolo-hale-aerial.jpeg", w: 1280, h: 719 },
    floorplan: { src: "/images/maps/paniolo-hale-floorplan.png", w: 588, h: 496 },
  },
  {
    name: "Kepuhi Beach Resort",
    area: "Maunaloa · West End",
    note: "West Molokaʻi resort condominiums beside Kepuhi Beach.",
    map: { src: "/images/maps/kepuhi-map.png", w: 731, h: 599 },
    aerial: { src: "/images/maps/kepuhi-aerial.jpg", w: 2000, h: 731 },
    floorplan: { src: "/images/maps/kepuhi-floorplan.png", w: 408, h: 555 },
  },
  {
    name: "Pāpōhaku Ranchlands",
    area: "Maunaloa · West End",
    note: "Large residential lots above Molokaʻi's longest white-sand beach.",
    map: {
      src: "/images/maps/papohaku-map.png",
      w: 4000,
      h: 1636,
      full: "/images/maps/papohaku-ranchlands-survey.pdf",
      label: "Lot map",
    },
    aerial: { src: "/images/maps/papohaku-aerial.jpg", w: 1500, h: 2000 },
  },
  {
    name: "Kawela",
    area: "Kaunakakai · South Shore",
    note: "Two-acre hillside lots, all with sweeping ocean views.",
    map: { src: "/images/maps/kawela-map.jpg", w: 1600, h: 1007 },
    aerial: {
      src: "/images/maps/kawela-view.jpg",
      w: 1080,
      h: 608,
      label: "Ocean view from the lots",
    },
  },
];
