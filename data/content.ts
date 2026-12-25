/**
 * All copy, services and stand concepts for the site live in this file.
 *
 * - `draft: true` marks copy that was written for you and still needs your approval.
 * - `placeholder: true` marks an image that still has to be supplied. The site shows a line
 *   drawing with a "Placeholder" label. To replace one: add your image to /public/images,
 *   change `src`, and delete the `placeholder` line.
 * - In headings, *asterisks* mark the gold serif italic words.
 */

/** `design` marks 3D designs, so the gallery can tell them apart from site photographs. */
/** `focus` is the part of the picture to keep in view when it is cropped, such as "100% 50%" for the right side. */
export type Picture = { src: string; alt: string; placeholder?: boolean; design?: boolean; focus?: string };
export type StandConcept = { name: string; caption: string; image: Picture; draft?: boolean };
export type Service = {
  id: string;
  name: string;
  title: string;
  text: string;
  tags: string[];
  cta: string;
  image?: Picture;
  gallery?: StandConcept[];
  draft?: boolean;
};

export type Project = { slug: string; summary: string; name: string; type: string; place: string; position: string; cover?: Picture; photos: Picture[] };
export type Film = { title: string; detail: string; length: string; src: string; poster: string; project?: string };

const images = {
  doubleDecker: { src: "/images/double-decker.webp", alt: "Two-level exhibition stand with a curved white frame, gold edge lighting, central staircase and upstairs lounge" },
  pavilion: { src: "/images/sculpted-pavilion.webp", alt: "White pavilion made of sweeping arches with gold light lines, a curved reception desk and indoor trees" },
  stage: { src: "/images/event-stage.webp", alt: "Conference stage with four armchairs in front of a wide curved screen, seen from the dining tables" },
  ledWall: { src: "/images/led-wall.webp", alt: "Wide curved LED wall showing flowing copper light behind a stage" },
  branding: { src: "/images/brand-display.webp", alt: "Curved display wall, two roll-up banners, an illuminated wall sign and a floor sign with sample branding" },
} satisfies Record<string, Picture>;

const drawing = (file: string, alt: string): Picture => ({ src: `/images/stands/${file}.svg`, alt, placeholder: true });

const project = (file: string, alt: string, design = false): Picture => ({ src: `/images/projects/${file}.webp`, alt, design });

export const brand = {
  name: "EVORA Events & Media",
  tagline: "Ideas into experiences.",
  description: "Exhibition stands, events, LED & AV, branding and media across Saudi Arabia, India and the UAE.",
  logo: { src: "/images/evora-logo.webp", width: 640, height: 496, alt: "EVORA Media & Events" },
  whatsapp: { display: "+966 53 287 7482", number: "966532877482" },
  phoneIndia: { display: "+91 8086 883 885", href: "tel:+918086883885" },
  email: "info@evoraeventsmedia.com",
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our work", href: "/work" },
  { label: "Gallery", href: "/gallery" },
];
export const navCta = { label: "Start a project", href: "/contact" };

export const hero = {
  label: "Design. Create. Inspire.",
  title: ["Beyond events.", "Into *experiences.*"],
  text: ["Spaces that inspire. Stories that connect.", "Brand moments that stay with you."],
  cta: { label: "Let’s create something extraordinary", href: "/contact" },
  markets: ["Saudi Arabia", "India", "UAE"],
  explore: { label: "Explore EVORA", href: "#studio" },
  credit: "EVORA design concept",
  image: images.doubleDecker,
  /** Slideshow, 3 seconds each (the time is set in app/globals.css, .hero-timer). `position` is the part of the picture to keep in view.
   * `side` keeps tall photos on the right on desktop, so the whole stand is visible. */
  slides: [
    { title: "Double-decker stand", detail: "EVORA design concept", image: images.doubleDecker, position: "68% 50%" },
    { title: "Bosnia & Herzegovina", detail: "JTTX 2026, Jeddah", image: project("bosnia-1", "Bosnia and Herzegovina pavilion with hanging sign and reception desk"), position: "50% 45%", href: "/work/bosnia-herzegovina", side: true },
    { title: "Int. Medical Health", detail: "World Health Expo", image: project("imh-1", "International Medical Health Co. stand at World Health Expo"), position: "50% 45%", href: "/work/international-medical-health" },
    { title: "Hotpack", detail: "Exhibition stand", image: project("hotpack-2", "Hotpack exhibition stand with illuminated canopy and blue floor lighting"), position: "50% 25%", href: "/work/hotpack", side: true },
    { title: "Aluminum Touch", detail: "3D stand design", image: project("aluminum-touch-1", "3D design of the Aluminum Touch exhibition stand"), position: "50% 40%", href: "/work/aluminum-touch", side: true },
    { title: "Ellavysse", detail: "Mall kiosk", image: project("ellavysse-2", "Round lit arch of the Ellavysse mall kiosk"), position: "50% 60%", href: "/work/ellavysse", side: true },
  ] as { title: string; detail: string; image: Picture; position: string; href?: string; side?: boolean }[],
};

export const strip = ["Exhibitions", "Events", "LED & AV", "Branding", "Media", "Experiences"];

export const approach = {
  label: "01 / The EVORA approach",
  title: ["Your vision.", "Our creative *canvas.*"],
  lead: "We bring brands into the real world through thoughtful design, compelling storytelling and memorable spaces.",
  body: "From the first sketch to the final detail, EVORA Events & Media brings together creative direction, production planning and on-site coordination. One connected approach to your next exhibition, launch or brand activation.",
  link: { label: "Discover the possibilities", href: "/services" },
  footnotes: ["Creativity with purpose", "Detail in every direction"],
};

export const standConcepts: StandConcept[] = [
  { name: "3 × 3 m compact booth", caption: "A small footprint with room for one clear message and a proper welcome.", image: drawing("compact-booth", "Line drawing of a compact corner booth with a counter and wall screen"), draft: true },
  { name: "Single-decker stand", caption: "Reception, display and seating on one open, easy to read level.", image: project("aluminum-touch-1", "3D design of a one-level silver stand with a sweeping canopy, seating and a reception desk", true), draft: true },
  { name: "Double-decker stand", caption: "Two levels for impactful displays and an elevated meeting lounge.", image: images.doubleDecker },
  { name: "Large exhibition pavilion", caption: "Sweeping architecture that draws visitors in from across the hall.", image: images.pavilion, draft: true },
  { name: "Cobalt island stand", caption: "Bright blue walls under a white canopy, open to visitors on several sides.", image: project("hotpack-design", "3D design of a blue and white island stand with a wraparound canopy", true), draft: true },
  { name: "Emerald timber pavilion", caption: "Warm timber lines and deep green details for a calmer pace.", image: drawing("emerald-timber", "Line drawing of a timber-beamed pavilion with green furniture"), draft: true },
  { name: "Violet digital stand", caption: "Wall to wall screens that let your content set the mood.", image: drawing("violet-digital", "Line drawing of a stand with two violet screen walls and demo points"), draft: true },
  { name: "Coral product gallery", caption: "Plinths and framed displays that give every product its own space.", image: drawing("coral-gallery", "Line drawing of a gallery stand with coral plinths and wall frames"), draft: true },
  { name: "Burgundy hospitality stand", caption: "A lounge first layout, made for longer and better conversations.", image: drawing("burgundy-hospitality", "Line drawing of a burgundy lounge stand with a bar and table seating"), draft: true },
  { name: "Teal double-decker", caption: "Product stories below, private meetings above, one bold colour throughout.", image: drawing("teal-double-decker", "Line drawing of a two-level teal stand with a staircase"), draft: true },
];

export const services = {
  label: "02 / What we do",
  title: ["One partner.", "A world of *possibilities.*"],
  side: ["From the space you build", "to the story you tell."],
  items: [
    {
      id: "exhibitions",
      name: "Exhibitions & stands",
      title: "Built to stand out.",
      text: "Explore 10 design concepts, from compact booths and island stands to large pavilions and double-decker spaces.",
      tags: ["3D design", "Fabrication planning", "Installation & dismantling"],
      cta: "Plan your exhibition",
      gallery: standConcepts,
    },
    {
      id: "events",
      name: "Events & activations",
      title: "Made to be remembered.",
      text: "Launches, conferences and brand activations, planned around the moment your guests will talk about afterwards.",
      tags: ["Event concepts", "Stage & set design", "On-site coordination"],
      cta: "Plan your event",
      image: images.stage,
      draft: true,
    },
    {
      id: "led-av",
      name: "LED screens & AV",
      title: "Light, sound and scale.",
      text: "Screens, sound and lighting considered together with the space, so your content feels part of the room.",
      tags: ["LED walls", "Sound & lighting", "Technical planning"],
      cta: "Plan your screens",
      image: images.ledWall,
      draft: true,
    },
    {
      id: "branding",
      name: "Branding & signage",
      title: "Seen from every angle.",
      text: "Display walls, banners and illuminated signs that carry one clear identity from the entrance to the last detail.",
      tags: ["Pop-up displays", "Roll-up banners", "Illuminated signage"],
      cta: "Plan your branding",
      image: images.branding,
      draft: true,
    },
    {
      id: "media",
      name: "Media & content",
      title: "The story, well told.",
      text: "Film, photography and screen content that introduce your brand before the event and keep it moving after.",
      tags: ["Event films", "Photography", "Screen content"],
      cta: "Plan your content",
      image: { src: "/images/films/gitex.webp", alt: "Frame from an EVORA event film at GITEX Global", focus: "100% 50%" },
      draft: true,
    },
  ] as Service[],
};

/** Real EVORA projects. Names and places come from your films and file names. */
export const work = {
  label: "Our work",
  title: ["From first sketch", "to *show floor.*"], // draft
  side: "Country pavilions, exhibition stands and retail kiosks. Site photographs sit beside the 3D designs they start from.", // draft
  // `position` is the part of the first photo to keep in the square crop. `cover` replaces it.
  items: [
    {
      slug: "bosnia-herzegovina",
      name: "Bosnia & Herzegovina",
      summary: "A national pavilion with a suspended sign, a central video tower and wood-finished counters around an open floor.", // draft
      type: "Country pavilion",
      place: "JTTX 2026, Jeddah",
      position: "50% 40%",
      photos: [
        project("bosnia-1", "Bosnia and Herzegovina pavilion with hanging sign and reception desk"),
        project("bosnia-2", "Corner view of the Bosnia and Herzegovina pavilion"),
        project("bosnia-3", "Bosnia and Herzegovina pavilion with counters and video tower"),
        project("bosnia-4", "Bosnia and Herzegovina pavilion seen across the hall"),
      ],
    },
    {
      slug: "international-medical-health",
      name: "International Medical Health Co.",
      summary: "An open stand with lit frames, product walls and seating for meetings in the middle of a busy hall.", // draft
      type: "Exhibition stand",
      place: "World Health Expo 2026, Dubai",
      position: "64% 50%",
      photos: [
        { src: "/images/films/whx.webp", alt: "Visitors in front of the International Medical Health Co. stand at World Health Expo" },
        project("imh-1", "International Medical Health Co. stand at World Health Expo"),
        project("imh-2", "Visitors at the International Medical Health Co. stand"),
      ],
    },
    {
      slug: "hotpack",
      name: "Hotpack",
      summary: "A corner stand with an illuminated canopy, open shelving and a blue light line that follows the floor.", // draft
      type: "Exhibition stand",
      place: "Site build and 3D design",
      position: "50% 22%",
      photos: [
        project("hotpack-2", "Hotpack exhibition stand with blue floor lighting"),
        project("hotpack-1", "Hotpack exhibition stand with illuminated canopy"),
        project("hotpack-design", "3D design of a Hotpack exhibition stand", true),
      ],
    },
    {
      slug: "ellavysse",
      name: "Ellavysse",
      summary: "A compact mall kiosk built around a round, lit arch, with display shelves and a service counter.", // draft
      type: "Mall kiosk",
      place: "Site build",
      position: "44% 50%",
      photos: [
        project("ellavysse-2", "Round lit arch of the Ellavysse mall kiosk"),
        project("ellavysse-4", "Ellavysse kiosk counter and arch"),
        project("ellavysse-1", "Ellavysse mall kiosk with lit display shelves"),
        project("ellavysse-3", "Ellavysse kiosk in a shopping mall"),
      ],
    },
    {
      slug: "aluminum-touch",
      name: "Aluminum Touch",
      summary: "A stand design where one sweeping metallic ribbon becomes the canopy, the column and the welcome.", // draft
      type: "Exhibition stand",
      place: "3D design",
      position: "50% 50%",
      photos: [
        project("aluminum-touch-1", "3D design of the Aluminum Touch exhibition stand", true),
        project("aluminum-touch-2", "Second view of the Aluminum Touch exhibition stand design", true),
      ],
    },
    {
      slug: "seashore",
      name: "Seashore",
      summary: "A blue and white stand design with raised branding, a large screen wall and a timber floor.", // draft
      type: "Exhibition stand",
      place: "3D design",
      position: "50% 50%",
      cover: project("seashore-cover", "3D design of the Seashore stand from above", true),
      photos: [
        project("seashore-3", "3D design of the Seashore stand from above", true),
        project("seashore-2", "3D design of the Seashore stand, corner view", true),
        project("seashore-1", "3D design of the Seashore stand, front view", true),
        project("seashore-4", "3D design of the Seashore stand, reception side", true),
      ],
    },
  ] as Project[],
};

export const films = {
  label: "EVORA on film",
  title: ["See the spaces", "in *motion.*"], // draft
  side: "Step onto the stands and into the crowd. Choose a film to watch it with sound.", // draft
  reel: { src: "/video/showreel.mp4", poster: "/images/films/showreel.webp", label: "EVORA showreel" },
  items: [
    { title: "Bosnia & Herzegovina Pavilion", detail: "JTTX 2026, Jeddah", length: "0:50", src: "/video/film-bosnia.mp4", poster: "/images/films/bosnia.webp", project: "bosnia-herzegovina" },
    { title: "International Medical Health Co.", detail: "World Health Expo 2026, Dubai", length: "1:13", src: "/video/film-whx.mp4", poster: "/images/films/whx.webp", project: "international-medical-health" },
    { title: "Hotpack", detail: "Gulfood 2026, Dubai", length: "1:00", src: "/video/film-hotpack.mp4", poster: "/images/films/hotpack.webp", project: "hotpack" },
    { title: "GITEX Global", detail: "Event film, Dubai 2026", length: "0:34", src: "/video/film-gitex.mp4", poster: "/images/films/gitex.webp" },
  ] as Film[],
};

export const glimpse = {
  label: "03 / A glimpse of the possible",
  title: ["Designed to make", "an *impression.*"],
  side: ["A visual direction for your next project.", "Concept imagery, ready to inspire."],
  items: [
    { label: "Exhibition design / Concept 01", title: "Sculpted to connect", image: images.pavilion as Picture },
    { label: "Event experience / Concept 02", title: "A stage for your story", image: images.stage as Picture },
    { label: "Brand visibility / Concept 03", title: "Impossible to overlook", image: images.branding as Picture },
  ],
  note: "Creative visualisations shown for inspiration; these are not presented as completed client projects.",
};

export const process = {
  label: "04 / From idea to impact",
  title: ["Great experiences.", "Considered at *every step.*"],
  link: { label: "Bring us your brief", href: "/contact" },
  steps: [
    { title: "Discover", text: "We begin with your brand, your audience and what success looks like." },
    { title: "Imagine", text: "Concepts, layouts and visual direction bring the opportunity into focus." },
    { title: "Create", text: "Materials, production and logistics come together around the agreed plan." },
    { title: "Deliver", text: "Site coordination, installation and finishing details bring the experience to life." },
  ],
};

export const markets = {
  label: "Connected by creativity",
  title: ["Local understanding.", "*International vision.*"],
  side: "Planning brand experiences across Saudi\u00a0Arabia, India and the UAE.",
  items: [
    { code: "KSA", name: "Saudi Arabia", detail: "Jeddah · Riyadh · Dammam" },
    { code: "India", name: "India", detail: "Kerala & beyond" },
    { code: "UAE", name: "United Arab Emirates", detail: "Regional project enquiries" },
  ],
};

export const contact = {
  label: "05 / Your next big moment",
  title: ["Let’s make", "it *memorable.*"],
  text: ["Have a space, an idea or a launch in mind?", "Start with a few details."],
  whatsappLabel: "Business WhatsApp",
  submit: "Send my brief on WhatsApp",
  note: "WhatsApp will open with your brief ready. Press send to share it with us.",
};

export const footer = {
  line: "Let’s create your next brand moment.",
  // Add Blogs and Careers here once those pages exist.
  links: [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/work" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact us", href: "/contact" },
  ],
  locationsLabel: "Across borders. Connected by ideas.",
  locationsTitle: "Our locations",
  locationsText: "Planning projects across three markets.",
  discuss: "Discuss a project",
  copyright: "© 2026 EVORA Events & Media",
};

/** Opening text of each inner page. All of it is draft copy, except where it repeats your brief. */
export const pages = {
  about: {
    label: "About EVORA",
    title: ["Ideas into", "*experiences.*"],
    text: "EVORA Events & Media designs and delivers exhibition stands, events, screens, branding and media for brands in Saudi Arabia, India and the UAE.",
    image: images.pavilion,
    concept: true,
    description: "How EVORA Events & Media works: creative direction, production planning and on-site coordination under one roof.",
  },
  services: {
    label: "What we do",
    title: ["One partner.", "Every *detail.*"],
    text: "Five services that work alone or together, from the space you build to the story you tell.",
    image: images.stage,
    concept: true,
    description: "Exhibition stands, events and activations, LED screens and AV, branding and signage, media and content.",
  },
  work: {
    label: "Our work",
    title: ["From first sketch", "to *show floor.*"],
    text: "Country pavilions, exhibition stands and retail kiosks, shown in site photographs and the 3D designs behind them.",
    image: { src: "/images/films/whx.webp", alt: "Visitors in front of the International Medical Health Co. stand at World Health Expo" } as Picture,
    concept: false,
    description: "Selected EVORA projects: country pavilions, exhibition stands and retail kiosks.",
  },
  gallery: {
    label: "Gallery",
    title: ["Every angle,", "in *one place.*"],
    text: "Site photographs, 3D designs, films and design concepts. Choose a type, then open any picture to see it in full.",
    description: "Photos, films and 3D designs of EVORA exhibition stands, pavilions and kiosks.",
  },
  contact: { description: "Start a project with EVORA Events & Media. Send your brief on WhatsApp, by email or by phone." },
};

export const principles = {
  label: "What we bring together",
  title: ["Three disciplines.", "One *team.*"], // draft
  items: [ // names from your brief, descriptions draft
    { title: "Creative direction", text: "The idea, the look and the way visitors move through the space, agreed before anything is built." },
    { title: "Production planning", text: "Materials, fabrication, graphics and technology planned as one job, with one schedule." },
    { title: "On-site coordination", text: "Installation, finishing and dismantling looked after at the venue, so your team can focus on visitors." },
  ],
};

export const cta = {
  title: ["Have a space in mind?", "Let’s make it *memorable.*"], // draft
  text: "Tell us about the venue, the dates and the idea. We will take it from there.", // draft
  button: { label: "Start a project", href: "/contact" },
};
