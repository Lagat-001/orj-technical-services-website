// Recent work — the single source for every gallery on the site.
//
// Add a photo: run `npm run gen:work` to optimise it into public/work/<set>/,
// then paste the printed entry into the right set below and write a caption.
//
// Rules for every entry:
//   • alt and caption describe the WORK, never the client or the location.
//   • no house numbers, street views, documents, number plates or possessions.
//   • photos are cropped to the work and kept under 300 KB.
//   • width/height must match the file so the grid never shifts on load.

export type WorkPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type WorkVideo = {
  src: string;
  alt: string;
  caption: string;
  poster: string;
};

export type WorkSet = {
  id: string;
  title: string;
  category: string;
  summary: string;
  /** Scope points shown beside the gallery. */
  scope: string[];
  photos: WorkPhoto[];
  videos: WorkVideo[];
};

/** The set shown on the home and services pages. */
export const featuredSetId = "red-light-therapy-chamber";

export const workSets: WorkSet[] = [
  {
    id: "red-light-therapy-chamber",
    title: "Red light therapy chamber",
    category: "Specialist equipment",
    summary:
      "The chamber arrived crated and without an installation team. We assembled it, ran a dedicated supply, connected the control panels and extract fan, then tested and commissioned the unit.",
    scope: [
      "Uncrating, positioning and full mechanical assembly",
      "Dedicated electrical supply, isolator and load check",
      "Control panel and extract fan wiring",
      "Lamp array, LED and touchscreen commissioning",
      "Function testing and client handover",
    ],
    photos: [
      {
        src: "/installations/chamber-open-doors.webp",
        alt: "Assembled therapy chamber with both doors open, showing the internal lamp array and floor plate",
        caption: "Chamber assembled and levelled, doors hung and aligned, lamp array seated.",
        width: 515,
        height: 1200,
      },
      {
        src: "/installations/chamber-front-elevation.webp",
        alt: "Front elevation of the assembled therapy chamber with the perimeter LED lit",
        caption: "Perimeter LED and canopy powered up on the dedicated supply.",
        width: 518,
        height: 1200,
      },
      {
        src: "/installations/chamber-interior-panel.webp",
        alt: "Interior of the therapy chamber showing lamp panels, handrails and the ceiling extract fan",
        caption: "Internal lamp panels, handrails and ceiling extract fan installed and secured.",
        width: 568,
        height: 1200,
      },
      {
        src: "/installations/chamber-controls-fan.webp",
        alt: "Close view of the chamber ceiling with twin touchscreen controllers and extract fan wired in",
        caption:
          "Twin touchscreen controllers wired, addressed and reading live — extract fan commissioned.",
        width: 553,
        height: 1200,
      },
      {
        src: "/installations/chamber-commissioned.webp",
        alt: "Therapy chamber running in a darkened room with the red light signature illuminated",
        caption:
          "Commissioned and handed over — full red light cycle running on the finished installation.",
        width: 745,
        height: 1180,
      },
    ],
    videos: [],
  },
  {
    id: "apartment-fit-out",
    title: "Apartment fit-out and tiling",
    category: "Fit-out & tiling",
    summary:
      "A high-rise apartment taken from bare shell to finished surfaces. Wet areas waterproofed and tiled, services first-fixed, partitions built, then large-format floors laid and protected until handover.",
    scope: [
      "Large-format floor and wall tiling",
      "Wet area waterproofing and tiling",
      "Partition walls, bulkheads and ceiling works",
      "First-fix pipework, conduit and containment",
      "Making good and floor protection until handover",
    ],
    photos: [
      {
        src: "/work/fit-out/floor-tiling-in-progress.webp",
        alt: "Technicians laying large-format floor tiles across a bare apartment living area",
        caption: "Large-format floor tiling in progress across the living area.",
        width: 1400,
        height: 1050,
      },
      {
        src: "/work/fit-out/tiling-large-format-laying.webp",
        alt: "Technician bedding a large-format floor tile and setting levelling clips",
        caption: "Tiles set out from a centre line and bedded with levelling clips.",
        width: 1280,
        height: 720,
      },
      {
        src: "/work/fit-out/floor-tiling-levelling-clips.webp",
        alt: "Floor tiles held flat by levelling clips while the adhesive cures",
        caption: "Levelling clips holding the tiles flat while the adhesive cures.",
        width: 1400,
        height: 1050,
      },
      {
        src: "/work/fit-out/wet-area-tiled-walls.webp",
        alt: "Wet area with walls fully tiled and the floor waterproofing membrane still exposed",
        caption: "Wet area walls tiled out over the waterproofing membrane.",
        width: 960,
        height: 1280,
      },
      {
        src: "/work/fit-out/wet-area-first-fix.webp",
        alt: "Wet area showing first-fix pipework and conduit at high level with tiled walls",
        caption: "First-fix pipework and conduit terminated ready for second fix.",
        width: 960,
        height: 1280,
      },
      {
        src: "/work/fit-out/wet-area-services-overhead.webp",
        alt: "Overhead ductwork and pipework run above a tiled wet area before the ceiling closes",
        caption: "Ductwork and pipework run at high level before the ceiling closes.",
        width: 960,
        height: 1280,
      },
      {
        src: "/work/fit-out/wall-preparation.webp",
        alt: "Technician preparing and making good a wall surface before finishes",
        caption: "Walls prepared and made good ahead of finishes.",
        width: 720,
        height: 1280,
      },
      {
        src: "/work/fit-out/corridor-floor-protection.webp",
        alt: "Corridor with partition walls built and protective sheeting taped over the finished floor",
        caption: "Partitions built and the finished floor protected while works continue.",
        width: 960,
        height: 1280,
      },
      {
        src: "/work/fit-out/access-tower-ceiling-works.webp",
        alt: "Mobile access tower set up in a tiled room for high-level ceiling works",
        caption: "Access tower in position for ceiling and high-level works.",
        width: 1400,
        height: 1050,
      },
      {
        src: "/work/fit-out/kitchen-recess-tiled.webp",
        alt: "Tiled kitchen recess with services capped and left ready for appliance connection",
        caption: "Kitchen recess tiled, services capped and ready for appliance connection.",
        width: 1400,
        height: 1050,
      },
      {
        src: "/work/fit-out/room-floor-complete.webp",
        alt: "Room with large-format floor tiling complete and grouted",
        caption: "Floor tiling complete and grouted, ready for handover.",
        width: 1400,
        height: 1050,
      },
    ],
    videos: [
      {
        src: "/projects/WhatsApp Video 2026-06-12 at 04.50.27.mp4",
        alt: "Walkthrough of the apartment during tiling works",
        caption: "Walkthrough during tiling works.",
        poster: "/work/fit-out/floor-tiling-in-progress.webp",
      },
      {
        src: "/projects/WhatsApp Video 2026-06-12 at 04.50.43.mp4",
        alt: "Walkthrough of the finished floor tiling",
        caption: "Walkthrough of the finished floor.",
        poster: "/work/fit-out/room-floor-complete.webp",
      },
    ],
  },
];

export const workCategories: string[] = [
  "All",
  ...Array.from(new Set(workSets.map((s) => s.category))),
];

export const photoCount = workSets.reduce((n, s) => n + s.photos.length, 0);
