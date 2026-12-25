export type Client = {
  name: string;
  image: string;
  accent: string;
  imageClass: string;
  stageClass: string;
  featured?: boolean;
  instagram?: string;
  rating?: number;
  services?: string[];
  testimonialDraft?: string;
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
    instagram: "mastparatha",
    rating: 4.6,
    services: ["Reels", "Social media management"],
    testimonialDraft:
      "Black Cardinal ne hamare online presence ko zyada professional banane mein help ki. Team ne hamare brand ko samjha, communication clear rakhi aur poora process easy banaya. Overall experience kaafi accha raha.",
  },
  {
    name: "Jai Ambe Fashion World",
    image: "/images/clients/jai-ambe-fashion-world.png",
    accent: "#f5c542",
    imageClass: "client-logo-image client-logo-image--jai",
    stageClass: "",
    rating: 4.9,
    services: ["Google Profile optimization", "Instagram branding"],
  },
  {
    name: "Rajwade Hind",
    image: "/images/clients/rajwade-hind.png",
    accent: "#d7a63b",
    imageClass: "client-logo-image client-logo-image--rajwade",
    stageClass: "",
    instagram: "rajwade_hind",
    rating: 4.8,
    services: ["Social media management", "Reels", "Creatives", "Branding", "NFC Google review card"],
    testimonialDraft:
      "Black Cardinal ki team ne hamare brand ko ek fresh aur premium direction di. Unhone hamari requirements ko patiently samjha, time par updates diye aur humein apna business online confidently present karne mein help ki.",
  },
  {
    name: "Nanhe Kadam Morena",
    image: "/images/clients/nanhe-kadam-morena.png",
    accent: "#ef5b69",
    imageClass: "client-logo-image client-logo-image--nanhe",
    stageClass: "",
    rating: 4.9,
    services: ["Social media management", "Reels", "Branding"],
    testimonialDraft:
      "Black Cardinal ke saath kaam karna bahut smooth raha. Team ne hamare business ko samjha aur aisa content create kiya jo customers ke liye friendly aur relevant feel hota hai. Unki consistency aur support ki hum appreciate karte hain.",
  },
  {
    name: "Shri Banke Bihari Fast Food",
    image: "/images/clients/shri-banke-bihari-fast-food.png",
    accent: "#e99a54",
    imageClass: "client-logo-image client-logo-image--banke",
    stageClass: "client-logo-stage--light",
    rating: 5,
    services: ["Digital menu"],
  },
];
