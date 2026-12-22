export type Client = {
  name: string;
  image: string;
  accent: string;
  imageClass: string;
  stageClass: string;
  featured?: boolean;
  instagram?: string;
};

export const clients: Client[] = [
  {
    name: "The Brain Education Morena",
    image: "/images/clients/the-brain-education-morena.png",
    accent: "#2b61b7",
    imageClass: "client-logo-image client-logo-image--brain",
    stageClass: "client-logo-stage--light",
    featured: true,
  },
  {
    name: "Mast Paratha",
    image: "/images/clients/mast-paratha.jpg",
    accent: "#e8b23e",
    imageClass: "client-logo-image client-logo-image--mast",
    stageClass: "",
    instagram: "mastparathafamily",
  },
  {
    name: "Jai Ambe Fashion World",
    image: "/images/clients/jai-ambe-fashion-world.png",
    accent: "#f5c542",
    imageClass: "client-logo-image client-logo-image--jai",
    stageClass: "",
  },
  {
    name: "Rajwade Hind",
    image: "/images/clients/rajwade-hind.png",
    accent: "#d7a63b",
    imageClass: "client-logo-image client-logo-image--rajwade",
    stageClass: "",
    instagram: "rajwade_hind",
  },
  {
    name: "Nanhe Kadam Morena",
    image: "/images/clients/nanhe-kadam-morena.png",
    accent: "#ef5b69",
    imageClass: "client-logo-image client-logo-image--nanhe",
    stageClass: "",
  },
  {
    name: "Shri Banke Bihari Fast Food",
    image: "/images/clients/shri-banke-bihari-fast-food.png",
    accent: "#e99a54",
    imageClass: "client-logo-image client-logo-image--banke",
    stageClass: "client-logo-stage--light",
  },
];
