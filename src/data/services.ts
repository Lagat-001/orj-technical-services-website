// Service catalogue — 8 groups, 26 services.
// Copy is supplied by the client and must not be rewritten or embellished.
// Edit here; no component markup needs touching.

export type Service = {
  name: string;
  description: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  /** Icon key resolved in components/ui/Icons.tsx */
  icon: string;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "electrical-power",
    title: "Electrical & Power",
    icon: "bolt",
    services: [
      {
        name: "Electrical Installation & Wiring",
        description:
          "New circuits, rewiring and dedicated supplies for heavy equipment. Cable sizing and load calculations done properly.",
      },
      {
        name: "Distribution Board Works",
        description:
          "New boards, upgrades, breaker changes, load balancing across phases, correct labelling and schedules.",
      },
      {
        name: "Lighting Installation",
        description:
          "Indoor, outdoor and landscape lighting. LED upgrades, dimming and controls.",
      },
      {
        name: "Testing & Certification",
        description:
          "Insulation resistance, earth continuity, loop impedance and RCD testing, with written results you can keep.",
      },
    ],
  },
  {
    id: "plumbing-drainage",
    title: "Plumbing & Drainage",
    icon: "drop",
    services: [
      {
        name: "Water Supply Installation",
        description:
          "Cold and hot water pipework, valves, filters and pressure systems using potable-approved materials.",
      },
      {
        name: "Drainage & Waste Systems",
        description:
          "HDPE and uPVC waste, traps and floor drains, including F&B specification work for commercial kitchens.",
      },
      {
        name: "Taps, Mixers & Sanitaryware",
        description:
          "Supply and installation of taps, mixers, showers, WCs, basins and water heaters. Replacing worn or leaking fittings and re-piping where needed.",
      },
      {
        name: "Leak Detection & Repair",
        description:
          "Tracing hidden leaks, repairing the cause, and making the finishes good afterwards.",
      },
    ],
  },
  {
    id: "air-conditioning-ventilation",
    title: "Air Conditioning & Ventilation",
    icon: "ac",
    services: [
      {
        name: "Air Conditioning",
        description:
          "Supply, installation, servicing and repair of split, ducted and VRF systems.",
      },
      {
        name: "Kitchen & Extract Ventilation",
        description:
          "Extract hoods, ducting, fans and air balancing for kitchens and plant rooms.",
      },
    ],
  },
  {
    id: "smart-home-automation",
    title: "Smart Home & Automation",
    icon: "smart",
    services: [
      {
        name: "Home Automation",
        description:
          "Lighting, climate, curtains and access controlled from your phone or a wall panel. We can integrate with what you already have.",
      },
      {
        name: "Automatic Curtains & Blinds",
        description:
          "Motorised tracks with remote, app or scheduled control. Quiet operation, tidy cabling, linked to your automation system.",
      },
      {
        name: "Automatic Garage Doors",
        description:
          "Motorised doors with safety sensors that stop on obstruction. Remote, keypad and phone access.",
      },
      {
        name: "Door & Window Sensors",
        description:
          "Magnetic contacts that tell you the moment a door or window opens. Alerts straight to your phone, and can trigger lights or alarms.",
      },
      {
        name: "House Control Sensors",
        description:
          "Motion, presence, temperature, humidity, water leak and smoke sensors. Lights that come on as you walk in, and a warning before a small problem becomes a big one.",
      },
    ],
  },
  {
    id: "security-access",
    title: "Security & Access",
    icon: "camera",
    services: [
      {
        name: "CCTV Cameras",
        description:
          "Indoor and outdoor cameras with night vision and recording. Watch live on your phone from anywhere. We handle cabling, mounting, recorder and setup.",
      },
      {
        name: "Access Control & Intercom",
        description: "Video intercom, keypad and card entry, and gate automation.",
      },
    ],
  },
  {
    id: "specialist-equipment",
    title: "Specialist Equipment Installation",
    icon: "chamber",
    services: [
      {
        name: "Imported & Specialist Equipment",
        description:
          "Assembly, hardwiring, testing and commissioning of equipment that arrives without an installation team. Wellness and therapy chambers, saunas, gym plant.",
      },
      {
        name: "Commercial Kitchen Equipment",
        description:
          "Positioning and connection of water, drainage and power to catering equipment, to F&B specification.",
      },
    ],
  },
  {
    id: "ceilings-finishes-fitout",
    title: "Ceilings, Finishes & Fit-Out",
    icon: "ceiling",
    services: [
      {
        name: "Gypsum Ceilings & Partitions",
        description:
          "Suspended ceilings, bulkheads, coves and partition walls. We cut in for lights, AC grilles and speakers, then tape, skim and paint to a finished surface.",
      },
      {
        name: "Epoxy Resin Flooring",
        description:
          "Seamless resin floors for garages, kitchens, plant rooms and terraces. Hard wearing, chemical and slip resistant, easy to clean.",
      },
      {
        name: "Builders Work & Making Good",
        description:
          "Core drilling, penetrations, fire-stopping, joinery adjustment and reinstatement of finishes.",
      },
    ],
  },
  {
    id: "documentation-support",
    title: "Documentation & Support",
    icon: "doc",
    services: [
      {
        name: "Shop Drawings & Submittals",
        description:
          "Installation drawings, material approval requests and method statements prepared for consultant and authority approval.",
      },
      {
        name: "Maintenance Contracts",
        description:
          "Scheduled preventive maintenance for villas and commercial premises, with call-out cover.",
      },
      {
        name: "Manpower Supply",
        description: "Skilled technicians and helpers supplied daily, monthly or by project.",
      },
    ],
  },
];

/** Closing line shown under the services section. */
export const servicesClosing = {
  lead: "Not on the list? Ask us.",
  body:
    "If it involves power, water, air or machinery, we will either do it ourselves or tell you honestly who should.",
};

export const serviceCount = serviceGroups.reduce((n, g) => n + g.services.length, 0);

/** Flat list of service names — used for the contact form and structured data. */
export const serviceNames = serviceGroups.flatMap((g) => g.services.map((s) => s.name));
