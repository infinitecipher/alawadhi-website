export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "reception" | "atrium" | "corridors" | "lounge" | "consultation";
  categoryLabel: string;
  width: number;
  height: number;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "lounge-skyline",
    src: "/images/clinic/lounge-skyline.jpeg",
    alt: "Elegant waiting lounge with circular sofa arrangement, indoor tree, and floor-to-ceiling windows overlooking Kuwait City skyline",
    category: "lounge",
    categoryLabel: "Lounge",
    width: 1200,
    height: 800,
  },
  {
    id: "atrium-wide",
    src: "/images/clinic/atrium-wide.jpeg",
    alt: "Full atrium with mature tree, warm natural lighting, and frosted glass therapy room doors",
    category: "atrium",
    categoryLabel: "Atrium",
    width: 1200,
    height: 800,
  },
  {
    id: "reception-desk",
    src: "/images/clinic/reception-desk.jpeg",
    alt: "Clinic reception desk with backlit m logo and wordmark on textured travertine tile wall",
    category: "reception",
    categoryLabel: "Reception",
    width: 1200,
    height: 900,
  },
  {
    id: "atrium-closeup",
    src: "/images/clinic/atrium-closeup.jpeg",
    alt: "Close-up of central atrium tree with round ottoman bench and natural skylight above",
    category: "atrium",
    categoryLabel: "Atrium",
    width: 800,
    height: 1200,
  },
  {
    id: "awards-reception",
    src: "/images/clinic/awards-reception.jpeg",
    alt: "Curved organic arch ceiling over awards display shelf and reception area",
    category: "reception",
    categoryLabel: "Reception",
    width: 1200,
    height: 900,
  },
  {
    id: "corridor",
    src: "/images/clinic/corridor.jpeg",
    alt: "Long corridor with elegant lattice columns, Clinic 4 signage, and ceiling cove lighting",
    category: "corridors",
    categoryLabel: "Corridors",
    width: 1200,
    height: 800,
  },
  {
    id: "atrium-evening",
    src: "/images/clinic/atrium-evening.jpeg",
    alt: "Atrium bathed in warm evening lighting, creating a calm therapeutic atmosphere",
    category: "atrium",
    categoryLabel: "Atrium",
    width: 1200,
    height: 800,
  },
  {
    id: "consultation-room",
    src: "/images/clinic/consultation-room.jpeg",
    alt: "Dr. Mariam's consultation room with comfortable patient chair, wooden desk, and credential wall",
    category: "consultation",
    categoryLabel: "Consultation",
    width: 1200,
    height: 900,
  },
  {
    id: "atrium-logo-wall",
    src: "/images/clinic/atrium-logo-wall.jpeg",
    alt: "Wide atrium view with the backlit m logo visible on the left wall, frosted glass doors beyond",
    category: "atrium",
    categoryLabel: "Atrium",
    width: 1200,
    height: 800,
  },
  {
    id: "awards-arch",
    src: "/images/clinic/awards-arch.jpeg",
    alt: "Awards and certification display area viewed through elegant organic arch, alternative angle",
    category: "reception",
    categoryLabel: "Reception",
    width: 900,
    height: 1200,
  },
  {
    id: "logo-foliage",
    src: "/images/clinic/logo-foliage.jpeg",
    alt: "Editorial shot of the clinic m logo through foreground plant foliage — branding and nature",
    category: "reception",
    categoryLabel: "Reception",
    width: 900,
    height: 1200,
  },
];

export const galleryCategories = [
  { id: "all" as const, label: "All" },
  { id: "reception" as const, label: "Reception" },
  { id: "atrium" as const, label: "Atrium" },
  { id: "corridors" as const, label: "Corridors" },
  { id: "lounge" as const, label: "Lounge" },
  { id: "consultation" as const, label: "Consultation" },
];
