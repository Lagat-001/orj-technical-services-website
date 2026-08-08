// Installation gallery — captions live here, not in the markup.
// Add a photo: drop the file in public/installations/ and add an entry below.
//
// Rules for every entry:
//   • alt describes the WORK, never the client or the location.
//   • no house numbers, street views, documents, number plates or possessions.
//   • images are cropped tight to the equipment and kept under 300 KB.
//   • width/height must match the file so the grid never shifts on load.

export type Installation = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type InstallationSet = {
  id: string;
  title: string;
  category: string;
  summary: string;
  /** Scope points shown beside the gallery. */
  scope: string[];
  images: Installation[];
};

export const installationSets: InstallationSet[] = [
  {
    id: "red-light-therapy-chamber",
    title: "Red light therapy chamber",
    category: "Specialist equipment installation",
    summary:
      "The chamber arrived crated and without an installation team. We assembled it, ran a dedicated supply, connected the control panels and extract fan, then tested and commissioned the unit.",
    scope: [
      "Uncrating, positioning and full mechanical assembly",
      "Dedicated electrical supply, isolator and load check",
      "Control panel and extract fan wiring",
      "Lamp array, LED and touchscreen commissioning",
      "Function testing and client handover",
    ],
    images: [
      {
        src: "/installations/chamber-open-doors.webp",
        alt: "Assembled therapy chamber with both doors open, showing the internal lamp array and floor plate",
        caption:
          "Chamber assembled and levelled, doors hung and aligned, lamp array seated.",
        width: 515,
        height: 1200,
      },
      {
        src: "/installations/chamber-front-elevation.webp",
        alt: "Front elevation of the assembled therapy chamber with the perimeter LED lit",
        caption:
          "Perimeter LED and canopy powered up on the dedicated supply.",
        width: 518,
        height: 1200,
      },
      {
        src: "/installations/chamber-interior-panel.webp",
        alt: "Interior of the therapy chamber showing lamp panels, handrails and the ceiling extract fan",
        caption:
          "Internal lamp panels, handrails and ceiling extract fan installed and secured.",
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
  },
];

/** Every image across every set, in order — used by the compact home showcase. */
export const allInstallationImages: Installation[] = installationSets.flatMap((s) => s.images);
