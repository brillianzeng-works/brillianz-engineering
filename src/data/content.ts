import { seedMedia } from "./media";

const imagesIn = (category: string) =>
  seedMedia.filter((m) => m.kind === "image" && m.category === category).map((m) => m.url);

const videoIn = (category: string, title: string) =>
  seedMedia.find((m) => m.kind === "video" && m.category === category && m.title === title);

const towers = imagesIn("water-towers");
const solar = imagesIn("solar");
const tiles = imagesIn("tiles");
const plumbing = imagesIn("plumbing");
const electrical = imagesIn("electrical");
const general = imagesIn("general");

export const seedSettings: { key: string; value: Record<string, unknown> }[] = [
  {
    key: "company",
    value: {
      name: "Brillianz Engineering Works",
      short_name: "Brillianz",
      tagline: "Engineering that holds up.",
      phone: "+254 718 774 575",
      whatsapp: "+254718774575",
      email: "brillianzeng@gmail.com",
      address: "Eldoret, Uasin Gishu County, Kenya",
      hours: "Mon – Sat, 8:00am – 6:00pm",
      service_area: "Eldoret, Uasin Gishu and the wider Kenyan market",
    },
  },
  {
    key: "home",
    value: {
      eyebrow: "Brillianz Engineering Works · Eldoret, Kenya",
      headline: "Professional Engineering & Construction Solutions",
      subheadline:
        "Based in Eldoret, Brillianz Engineering Works designs, fabricates and installs elevated water storage, solar power, plumbing, electrical and tiling works for homes, schools, farms and commercial sites.",
      primary_cta: "Get a quote",
      secondary_cta: "View our projects",
      hero_image: towers[24] ?? towers[0],
      about_image: general[10] ?? general[0],
      // Numeric statistics are intentionally empty — add them from the dashboard
      // once you have figures you are happy to publish.
      stats: [],
      trust: [
        "Quality workmanship",
        "Reliable service",
        "Professional installation",
        "Customer-focused approach",
        "Safety-conscious work",
        "Residential & commercial solutions",
      ],
      why: [
        {
          title: "Engineered, not improvised",
          body: "Every tower and tank stand is sized for its load, wind exposure and soil before a single member is cut.",
        },
        {
          title: "One team, whole site",
          body: "Steel fabrication, plumbing, electrical, solar and finishes handled in-house, so trades never wait on each other.",
        },
        {
          title: "Finish that inspects well",
          body: "Clean welds, straight conduit, level tiles and pressure-tested lines — work that passes handover the first time.",
        },
        {
          title: "Clear quotations",
          body: "Scope, materials and timelines written down before work starts, so there are no surprise variations.",
        },
      ],
      trust_title: "Why clients trust us",
      trust_body:
        "We work to a single standard on every site — residential or commercial, one trade or the full build.",
    },
  },
  {
    key: "about",
    value: {
      intro:
        "Brillianz Engineering Works is a Kenyan engineering and construction contractor. We build the parts of a property that have to work every day: water storage and reticulation, power, drainage and finishes.",
      story:
        "The company grew out of hands-on site work — fabricating tank stands, wiring homes and running water lines for clients who needed one contractor who could finish the job. Today we run full site teams for water towers, solar installations, plumbing, electrical works and tiling, and we still measure ourselves the same way: does it hold up, and would we sign our name on it?",
      values: [
        { title: "Safety first", body: "Harnesses, helmets and proper access on every elevated job. No shortcuts at height." },
        { title: "Honest scoping", body: "Clear quotations, realistic timelines and no surprise variations mid-project." },
        { title: "Local knowledge", body: "We build for Kenyan sites — borehole pressures, grid realities and local material supply." },
        { title: "Workmanship", body: "Our welds, conduits and joints are meant to be looked at closely." },
      ],
      // Add real, verifiable credentials here from the dashboard (About page tab).
      certifications: [
        "Trained fabrication and installation crews",
        "Residential and commercial installations",
        "Safety-conscious working practices on every site",
      ],
      image: general[3] ?? general[0],
    },
  },

  {
    key: "seo",
    value: {
      site_title: "Brillianz Engineering Works | Water Towers, Solar, Plumbing & Electrical in Eldoret, Kenya",
      site_description:
        "Eldoret-based engineering contractor for elevated steel water towers, solar power, plumbing, electrical installations and tiling across Kenya. Request a site visit today.",
      keywords:
        "engineering contractor Eldoret, water tower Eldoret, steel tank stand Kenya, solar installation Eldoret, plumbing contractor Eldoret, electrical contractor Uasin Gishu, tiling contractor Eldoret",
    },
  },
  {
    key: "social",
    value: { facebook: "", instagram: "", linkedin: "", tiktok: "" },
  },
];

export const seedServices = [
  {
    slug: "water-towers",
    title: "Water Towers & Tank Stands",
    tagline: "Elevated storage engineered for real pressure",
    icon: "tower",
    summary:
      "Steel and timber elevated tank stands from 2m to 9m, sized for your tank volume, wind load and site soil — fabricated, erected and plumbed by one team.",
    description:
      "We design and build elevated water storage that delivers usable pressure without a pump running all day. Every tower starts with the tank volume, the head you need at the furthest outlet, and the ground it will stand on. We fabricate the frame from hot-rolled sections, bolt or weld to a reinforced concrete base, and finish with anti-corrosion coating. Multi-tank platforms, ladder access, guard rails and full tank plumbing are all part of the scope.",
    features: [
      "Single and multi-tank platforms (1,000L – 10,000L+ per tank)",
      "Structural steel and treated timber frames",
      "Reinforced concrete pad and anchor design",
      "Anti-corrosion preparation and coating",
      "Ladder access, guard rails and safe working platforms",
      "Inlet, outlet, overflow and washout plumbing",
    ],
    process: [
      { title: "Site assessment", body: "We measure the site, check soil and confirm the head required at every outlet." },
      { title: "Design & quote", body: "Frame sizing, foundation detail and a fixed-scope quotation." },
      { title: "Fabrication", body: "Members cut, drilled and welded to drawing before they reach site." },
      { title: "Erection & plumbing", body: "Base cast, frame erected, tanks set, lines connected and pressure tested." },
    ],
    media_category: "water-towers",
    banner_url: towers[35] ?? towers[0],
    sort: 1,
  },
  {
    slug: "solar-power",
    title: "Solar Power Systems",
    tagline: "Grid-tie, backup and off-grid PV",
    icon: "sun",
    summary:
      "Mounted PV arrays, carports, inverters, batteries and solar water heating — sized on your real consumption, not a guess.",
    description:
      "We install solar for homes, farms, schools and commercial sites: roof-mounted and ground-mounted arrays, purpose-built steel carport structures, hybrid inverters and battery banks. We start from a load audit so the array and storage match how you actually use power, then handle the mounting structure, DC and AC sides, protection and commissioning.",
    features: [
      "Load audit and system sizing",
      "Roof, ground and carport mounting structures",
      "Hybrid and grid-tie inverter installation",
      "Lithium and lead-acid battery banks",
      "DC/AC protection, earthing and surge arrest",
      "Solar water heating and borehole pumping",
    ],
    process: [
      { title: "Energy audit", body: "We log what your site consumes and when." },
      { title: "System design", body: "Array, inverter and storage sized with realistic yield figures." },
      { title: "Structure & install", body: "Mounting steelwork, panels, inverter, protection and wiring." },
      { title: "Commission & handover", body: "Testing, monitoring setup and a walkthrough of the system." },
    ],
    media_category: "solar",
    banner_url: solar[10] ?? solar[0],
    sort: 2,
  },
  {
    slug: "plumbing-and-drainage",
    title: "Plumbing & Drainage",
    tagline: "Clean lines, pressure tested",
    icon: "droplets",
    summary:
      "Water reticulation, mains, sanitary fittings, drainage and pump sets for new builds and renovations — installed and tested properly.",
    description:
      "From the water main to the shower mixer: PPR and HDPE reticulation, hot and cold distribution, soil and waste drainage, inspection chambers, booster pumps and pressure tanks. We chase, sleeve and pressure test before anything is closed up, and we document valve positions so future maintenance is not a demolition job.",
    features: [
      "Water mains, trenching and jointing",
      "PPR / HDPE hot and cold reticulation",
      "Soil, waste and vent drainage",
      "Sanitary ware and mixer installation",
      "Booster pumps and pressure tanks",
      "Pressure testing and leak certification",
    ],
    process: [
      { title: "Layout", body: "Fixture positions, routes and valve strategy agreed on drawing." },
      { title: "First fix", body: "Chases, sleeves and pipework installed and pressure tested." },
      { title: "Second fix", body: "Sanitary ware, mixers and trims fitted and commissioned." },
      { title: "Handover", body: "Valve schedule, test results and a live walkthrough." },
    ],
    media_category: "plumbing",
    banner_url: plumbing[3] ?? plumbing[0],
    sort: 3,
  },
  {
    slug: "electrical-installations",
    title: "Electrical Installations",
    tagline: "Safe, labelled, inspection-ready",
    icon: "zap",
    summary:
      "Domestic and commercial wiring, distribution boards, earthing, lighting design and backup changeover — neat conduit and correct protection throughout.",
    description:
      "Full electrical scope for new builds, extensions and rewires: conduit and trunking, cabling, distribution boards with correct protective devices, earthing and bonding, lighting circuits, sockets, security lighting and generator or inverter changeover. Boards are labelled and tested, and we hand over a circuit schedule.",
    features: [
      "Conduit, trunking and cable installation",
      "Distribution boards, MCB/RCD protection",
      "Earthing, bonding and surge protection",
      "Lighting design and installation",
      "Generator / inverter changeover",
      "Testing and circuit schedules",
    ],
    process: [
      { title: "Design", body: "Load schedule, circuit split and board layout." },
      { title: "Rough-in", body: "Conduit and boxes set out before plaster." },
      { title: "Cabling & board", body: "Cables drawn, board built up, protection sized." },
      { title: "Test & certify", body: "Continuity, insulation and RCD tests, then labelled handover." },
    ],
    media_category: "electrical",
    banner_url: electrical[4] ?? electrical[0],
    sort: 4,
  },
  {
    slug: "tiles-and-finishes",
    title: "Tiles & Finishes",
    tagline: "Level, square, sharp joints",
    icon: "grid",
    summary:
      "Floor and wall tiling, wet rooms, skirting, splashbacks and full interior finishing for homes, offices and rentals.",
    description:
      "Tiling that reads clean from the doorway: proper substrate preparation, laser-set datum lines, consistent joint widths and correctly detailed wet areas. We also handle screeds, waterproofing to wet rooms, skirtings, worktop splashbacks and the snag-free finishing that makes a handover feel complete.",
    features: [
      "Substrate preparation and screeding",
      "Floor and wall tiling, large-format included",
      "Wet room waterproofing and falls",
      "Skirting, trims and splashbacks",
      "Grouting, silicone detailing and sealing",
      "Snag correction and final cleaning",
    ],
    process: [
      { title: "Preparation", body: "Substrate checked, levelled and waterproofed where needed." },
      { title: "Set out", body: "Datum lines and cut planning so cuts land where they should." },
      { title: "Fixing", body: "Tiles fixed with the correct adhesive and joint spacing." },
      { title: "Finishing", body: "Grout, silicone, trims and a clean, snag-checked handover." },
    ],
    media_category: "tiles",
    banner_url: tiles[12] ?? tiles[0],
    sort: 5,
  },
];

const towerGalleryA = towers.slice(24, 33);
const towerGalleryB = towers.slice(0, 12);
const towerGalleryC = towers.slice(12, 24);

export const seedProjects = [
  {
    slug: "elevated-steel-water-tower",
    title: "Elevated Steel Water Tower",
    category: "water-towers",
    client: "Private residence",
    location: "Kenya",
    year: "2025",
    summary:
      "A galvanised steel tower carrying twin storage tanks on a working platform, delivering gravity pressure to the whole compound.",
    description:
      "The client was running a pump every time a tap opened. We sized a steel tower to give usable head at the furthest outlet, cast a reinforced pad, fabricated the frame off-site and erected it with tank platform, ladder access and full inlet, outlet, overflow and washout plumbing. The pump now fills the tanks once and the house runs on gravity.",
    scope: ["Structural design and fabrication", "Reinforced concrete base", "Twin tank platform", "Tank plumbing and pressure test"],
    cover_url: towerGalleryA[0] ?? towers[0],
    gallery: towerGalleryA,
    featured: true,
    sort: 1,
  },
  {
    slug: "timber-frame-tank-stand",
    title: "Timber Frame Tank Stand",
    category: "water-towers",
    client: "Farm client",
    location: "Kenya",
    year: "2025",
    summary:
      "A braced treated-timber stand for a 5,000L tank where steel was not practical — built for load, wind and long service.",
    description:
      "Not every site needs steel. Here we used treated timber with cross bracing and steel connections, on concrete footings, with a boarded platform for the tank. Full plumbing was tied into the existing house line, and the structure was detailed so the timber sheds water instead of holding it.",
    scope: ["Footings and setting out", "Braced timber frame", "Tank platform and boarding", "Line connection and testing"],
    cover_url: towerGalleryB[6] ?? towers[1],
    gallery: towerGalleryB,
    featured: true,
    sort: 2,
  },
  {
    slug: "multi-tank-water-tower",
    title: "Multi-Tank Institutional Tower",
    category: "water-towers",
    client: "Institutional client",
    location: "Kenya",
    year: "2024",
    summary: "A tall steel tower carrying multiple tanks for a site with high daily draw and unreliable supply.",
    description:
      "High-draw sites need buffer. We built a taller steel tower with a multi-tank platform, ladder access and guard rails, manifolded so tanks fill and draw evenly. The frame was hot-worked, coated and erected over a reinforced pad designed for the full loaded weight.",
    scope: ["Multi-tank platform design", "Manifolded tank plumbing", "Guard rails and ladder access", "Anti-corrosion coating"],
    cover_url: towerGalleryC[2] ?? towers[2],
    gallery: towerGalleryC,
    featured: true,
    sort: 3,
  },
  {
    slug: "solar-carport-array",
    title: "Solar Carport & PV Array",
    category: "solar",
    client: "Residential estate",
    location: "Kenya",
    year: "2025",
    summary: "A purpose-built steel carport doubling as the mounting structure for a rooftop-free PV array.",
    description:
      "The site had no usable roof plane, so we fabricated a steel carport that carries the array at optimum tilt and shelters vehicles underneath. DC runs were routed through conduit to the inverter and battery bank, with full protection, earthing and commissioning.",
    scope: ["Carport steelwork", "PV array mounting", "Inverter and battery installation", "Protection, earthing, commissioning"],
    cover_url: solar[10] ?? solar[0],
    gallery: solar,
    video_url: videoIn("general", "Structural works on site")?.url ?? null,
    video_poster_url: videoIn("general", "Structural works on site")?.poster_url ?? null,
    featured: true,
    sort: 4,
  },
  {
    slug: "house-plumbing-and-drainage",
    title: "Full House Plumbing & Drainage",
    category: "plumbing",
    client: "Private residence",
    location: "Kenya",
    year: "2025",
    summary: "Mains, hot and cold reticulation, drainage and sanitary fittings for a new residential build.",
    description:
      "We took the site from bare trench to commissioned fittings: water main laid and jointed, PPR hot and cold reticulation first-fixed and pressure tested, soil and waste drainage set to fall, then sanitary ware, mixers and shower sets installed and commissioned.",
    scope: ["Water main and trenching", "PPR hot and cold first fix", "Soil and waste drainage", "Sanitary ware and mixers"],
    cover_url: plumbing[3] ?? plumbing[0],
    gallery: plumbing,
    video_url: videoIn("plumbing", "Water main pipe laying")?.url ?? null,
    video_poster_url: videoIn("plumbing", "Water main pipe laying")?.poster_url ?? null,
    featured: true,
    sort: 5,
  },
  {
    slug: "interior-tiling-and-finishes",
    title: "Interior Tiling & Finishes",
    category: "tiles",
    client: "Private residence",
    location: "Kenya",
    year: "2025",
    summary: "Floor and wall tiling, wet room detailing and finishing across a full residential interior.",
    description:
      "Substrates were levelled and wet areas waterproofed before a tile was laid. Datum lines were set so cuts fall in the least visible positions, joints run consistent across rooms, and wet room falls actually drain. Finished with trims, silicone detailing and a snag walkthrough.",
    scope: ["Screed and substrate prep", "Wet room waterproofing", "Floor and wall tiling", "Trims, grout and snagging"],
    cover_url: tiles[12] ?? tiles[0],
    gallery: tiles,
    video_url: videoIn("tiles", "Finished interior walkthrough")?.url ?? null,
    video_poster_url: videoIn("tiles", "Finished interior walkthrough")?.poster_url ?? null,
    featured: true,
    sort: 6,
  },
  {
    slug: "electrical-installation",
    title: "Electrical Installation & Board",
    category: "electrical",
    client: "Private residence",
    location: "Kenya",
    year: "2024",
    summary: "Conduit, cabling, distribution board and lighting for a residential installation.",
    description:
      "Conduit and boxes were set out before plaster, cables drawn to a planned circuit split, and the distribution board built up with correctly sized protection. Circuits were tested and labelled, and the client received a schedule showing what each breaker controls.",
    scope: ["Conduit rough-in", "Cabling and circuit split", "Distribution board and protection", "Testing and labelling"],
    cover_url: electrical[4] ?? electrical[0],
    gallery: electrical,
    featured: false,
    sort: 7,
  },
  {
    slug: "structural-concrete-works",
    title: "Structural Concrete Works",
    category: "general",
    client: "Commercial site",
    location: "Kenya",
    year: "2025",
    summary: "Reinforced columns, beams and suspended slab works supporting a commercial build.",
    description:
      "Reinforcement fixed to schedule, formwork set plumb and braced, and pours managed for a clean strike. This is the groundwork the rest of our trades depend on — level, square and strong enough for what goes on top.",
    scope: ["Reinforcement fixing", "Formwork and propping", "Column and slab pours", "Strike and finishing"],
    cover_url: general[10] ?? general[0],
    gallery: general,
    video_url: videoIn("general", "Reinforced concrete column")?.url ?? null,
    video_poster_url: videoIn("general", "Reinforced concrete column")?.poster_url ?? null,
    featured: false,
    sort: 8,
  },
];

export const seedTestimonials = [
  {
    name: "James M.",
    role: "Homeowner",
    quote:
      "They sized the tower properly instead of guessing. Water pressure upstairs is finally normal and the pump barely runs now.",
    rating: 5,
    sort: 1,
  },
  {
    name: "Grace W.",
    role: "Property manager",
    quote:
      "One team handled plumbing, electrical and tiling, so nothing stalled waiting for another contractor. Handover was clean.",
    rating: 5,
    sort: 2,
  },
  {
    name: "Peter K.",
    role: "Farm owner",
    quote:
      "The solar and pumping setup has run through a full dry season without a single callout. Straight, honest work.",
    rating: 5,
    sort: 3,
  },
];

export const seedFaqs = [
  {
    question: "Which areas do you cover?",
    answer:
      "We are based in Eldoret and work across Kenya, including Uasin Gishu, Trans Nzoia, Kakamega, Nakuru and Nairobi. For sites further out we quote mobilisation separately so there are no hidden costs.",
    sort: 1,
  },
  {
    question: "How is a water tower priced?",
    answer:
      "Price depends on height, number and size of tanks, frame material and the foundation your soil needs. After a site visit you get a fixed-scope quotation covering fabrication, base, erection and plumbing.",
    sort: 2,
  },
  {
    question: "Do you handle design as well as installation?",
    answer:
      "Yes. We size structures, water systems and solar arrays ourselves, so the thing we install is the thing we designed and can stand behind.",
    sort: 3,
  },
  {
    question: "Can you take on plumbing, electrical and finishes on one project?",
    answer:
      "That is how we prefer to work. Running the trades under one team removes the gaps where projects usually lose time.",
    sort: 4,
  },
  {
    question: "How long does a typical installation take?",
    answer:
      "A standard elevated tower is usually complete within one to two weeks including the base curing. Plumbing, electrical or tiling packages depend on the size of the building — we give firm dates in the quotation.",
    sort: 5,
  },
  {
    question: "Do you offer maintenance after handover?",
    answer:
      "Yes. We service towers, pumps, solar systems and plumbing installations, and we respond to callouts for work we installed as a priority.",
    sort: 6,
  },
];
