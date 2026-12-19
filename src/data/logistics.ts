export interface ServiceItem {
  id: string;
  title: string;
  category: "Freight" | "Relocations" | "Warehousing" | "Customs";
  sla: string;
  startingAed: number;
  summary: string;
  specs: string[];
  video: string;
}

export const COMPANY = {
  name: "Al-Masar Logistics",
  tagline: "Precision UAE Relocations & GCC Freight.",
  hq: "Jebel Ali Free Zone (JAFZA), Dubai, UAE",
  phone: "+971 4 880 4200",
  phoneHref: "tel:+97148804200",
  email: "dispatch@almasar-uae.com",
  hours: "24/7 Dispatch · UAE & GCC Corridors",
  metrics: [
    { value: "99.4%", label: "On-Time SLA Across UAE" },
    { value: "48h", label: "GCC Cross-Border Clearance" },
    { value: "14,200+", label: "Corporate & Villa Moves" },
    { value: "24/7", label: "Live GPS Telemetry" },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "corporate-relocation",
    title: "Corporate Office Relocation",
    category: "Relocations",
    sla: "Weekend Zero-Downtime",
    startingAed: 4800,
    summary:
      "End-to-end IT rack packing, workstation tagging, and overnight floor-to-floor migration across DIFC, Business Bay, and Abu Dhabi.",
    specs: ["Anti-Static IT Crates", "Dedicated Move Captain", "AED 2M Transit Cover"],
    video: "/videos/dubai-skyline.mp4",
  },
  {
    id: "villa-relocation",
    title: "Executive Villa Relocation",
    category: "Relocations",
    sla: "White-Glove 24h",
    startingAed: 3200,
    summary:
      "Custom crating for fine art, marble furniture, and climate-controlled transport across Palm Jumeirah, Emirates Hills, and Saadiyat Island.",
    specs: ["Custom Wood Crating", "Climate-Controlled Van", "Full Unpacking"],
    video: "/videos/fleet-truck.mp4",
  },
  {
    id: "sea-freight-jafza",
    title: "FCL & LCL Sea Freight",
    category: "Freight",
    sla: "Jebel Ali Direct",
    startingAed: 2950,
    summary:
      "Direct container booking and consolidation through Jebel Ali and Khalifa Port with automated Dubai Trade customs clearance.",
    specs: ["20ft / 40ft HC", "Dubai Trade EDI", "Port-to-Door"],
    video: "/videos/10472290-hd_1920_1080_25fps.mp4",
  },
  {
    id: "gcc-road-freight",
    title: "GCC Cross-Border Road Freight",
    category: "Freight",
    sla: "24h-48h Transit",
    startingAed: 2100,
    summary:
      "Daily GPS-tracked flatbed and reefer departures linking Dubai, Abu Dhabi, Riyadh, Doha, Muscat, and Kuwait.",
    specs: ["Sila Border Pre-Clear", "Dual-Driver Express", "Live Telemetry"],
    video: "/videos/cargo-port.mp4",
  },
  {
    id: "bonded-warehousing",
    title: "Bonded & Climate Warehousing",
    category: "Warehousing",
    sla: "ISO 9001 Certified",
    startingAed: 1650,
    summary:
      "120,000 sq.ft JAFZA racked storage with barcode WMS, palletization, and same-day last-mile fulfillment.",
    specs: ["18°C-22°C Climate", "Real-Time WMS", "24/7 CCTV"],
    video: "/videos/warehouse-ops.mp4",
  },
  {
    id: "customs-brokerage",
    title: "UAE Customs & Documentation",
    category: "Customs",
    sla: "Under 4 Hours",
    startingAed: 850,
    summary:
      "Licensed customs brokers handling HS classification, Certificate of Origin, Mirsal-2 declarations, and duty optimization.",
    specs: ["Mirsal-2 Direct", "HS Code Audit", "Zero Demurrage Focus"],
    video: "/videos/cargo-port.mp4",
  },
];

export const SAMPLE_TRACKING: Record<
  string,
  {
    id: string;
    origin: string;
    destination: string;
    status: string;
    eta: string;
    progress: number;
    steps: { label: string; time: string; done: boolean }[];
  }
> = {
  "ALM-9042": {
    id: "ALM-9042",
    origin: "Jebel Ali Port, Dubai",
    destination: "Al Maryah Island, Abu Dhabi",
    status: "In Transit · E11 Corridor",
    eta: "Today, 16:40 GST",
    progress: 75,
    steps: [
      { label: "Customs Cleared (Mirsal-2)", time: "08:15 GST", done: true },
      { label: "Loaded at JAFZA Bay 4", time: "10:30 GST", done: true },
      { label: "En Route via Sheikh Zayed Rd", time: "13:10 GST", done: true },
      { label: "Final White-Glove Delivery", time: "Est. 16:40 GST", done: false },
    ],
  },
  "ALM-7718": {
    id: "ALM-7718",
    origin: "DIFC Gate Village, Dubai",
    destination: "Riyadh KAFD, KSA",
    status: "Border Cleared · Al Batha",
    eta: "Tomorrow, 11:00 AST",
    progress: 60,
    steps: [
      { label: "IT Racks Packed & Sealed", time: "Yesterday, 19:00", done: true },
      { label: "Departed Dubai Hub", time: "Today, 05:00", done: true },
      { label: "UAE-KSA Border Cleared", time: "Today, 11:45", done: true },
      { label: "Riyadh KAFD Offloading", time: "Est. Tomorrow 11:00", done: false },
    ],
  },
};

export const CORRIDOR_STOPS = [
  {
    stop: "01",
    hub: "Dubai · Jebel Ali Free Zone (HQ)",
    role: "Sea Port & Bonded Hub",
    detail: "120,000 sq.ft climate-controlled warehouse and Mirsal-2 customs desk.",
  },
  {
    stop: "02",
    hub: "Abu Dhabi · Khalifa Port & KIZAD",
    role: "Corporate & Government Moves",
    detail: "Dedicated white-glove relocation crews serving Al Maryah and Saadiyat.",
  },
  {
    stop: "03",
    hub: "Sharjah & Northern Emirates",
    role: "Industrial & Distribution",
    detail: "Same-day pallet distribution across SAIF Zone, Ajman, and RAK.",
  },
  {
    stop: "04",
    hub: "Al Sila / Al Batha GCC Gateway",
    role: "Cross-Border Express",
    detail: "Pre-cleared daily road freight into Riyadh, Dammam, Doha, and Muscat.",
  },
];
