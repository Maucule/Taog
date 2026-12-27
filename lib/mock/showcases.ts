export type ShowcaseStatus = "published" | "draft";

export type ShowcaseItem = {
  name: string;
  description: string;
  price: string;
  image: string;
};

export type Showcase = {
  id: string;
  token: string;
  title: string;
  description: string;
  status: ShowcaseStatus;
  date: string;
  logo: string;
  banner: string;
  item: ShowcaseItem;
};

export const showcases: Showcase[] = [
  {
    id: "night-shift",
    token: "abc123",
    title: "Night Shift / 01",
    description: "A quiet uniform for loud cities. Heavy cotton, clean lines, no extra noise.",
    status: "published",
    date: "2025-04-18",
    logo: "NS/01",
    banner: "Concrete after midnight. Always moving.",
    item: {
      name: "Signal Heavy Tee",
      description: "280gsm brushed cotton. Boxy fit. Tonal front mark.",
      price: "$92",
      image: "signal-tee",
    },
  },
  {
    id: "grey-matter",
    token: "grey404",
    title: "Grey Matter / SS25",
    description: "A study in texture, proportion, and the space between the pieces.",
    status: "draft",
    date: "2025-04-12",
    logo: "GM/25",
    banner: "Material first. Everything else follows.",
    item: {
      name: "Study Utility Shell",
      description: "Water-resistant shell with a cropped architectural cut.",
      price: "$218",
      image: "utility-shell",
    },
  },
  {
    id: "after-hours",
    token: "raw777",
    title: "After Hours / 02",
    description: "Off-duty pieces with a little more intention built into every seam.",
    status: "published",
    date: "2025-03-27",
    logo: "AH/02",
    banner: "Dress for the last train home.",
    item: {
      name: "Platform Cargo",
      description: "Relaxed nylon cargo with articulated knee shaping.",
      price: "$164",
      image: "platform-cargo",
    },
  },
];

export function getShowcaseByToken(token: string) {
  return showcases.find((showcase) => showcase.token === token);
}

export function getShowcaseById(id: string) {
  return showcases.find((showcase) => showcase.id === id);
}
