/**
 * ALL SITE CONTENT LIVES HERE.
 *
 * Photos and videos are in /public/media. Remaining gaps are marked TODO.
 */

export type Photo = { src: string; alt: string };

const photo = (file: string, alt: string): Photo => ({ src: `/media/${file}.jpg`, alt });

// "-tall" files are 3:4 crops of landscape originals.
const photos = {
  bosnia1: photo("bosnia-1", "Bosnia and Herzegovina pavilion with hanging sign and reception desk"),
  bosnia2: photo("bosnia-2", "Corner view of the Bosnia and Herzegovina pavilion"),
  bosnia3: photo("bosnia-3", "Bosnia and Herzegovina pavilion with counters and video tower"),
  bosnia4: photo("bosnia-4", "Bosnia and Herzegovina pavilion seen across the hall"),
  hotpack1: photo("hotpack-1", "Hotpack exhibition stand with illuminated canopy"),
  hotpack2: photo("hotpack-2", "Hotpack exhibition stand with blue floor lighting"),
  hotpackDesign: photo("hotpack-design-tall", "3D design of a Hotpack exhibition stand"),
  hotpackDesignWide: photo("hotpack-design", "3D design of a Hotpack exhibition stand"),
  imh1: photo("imh-1", "International Medical Health Co. stand at World Health Expo"),
  imh1Tall: photo("imh-1-tall", "International Medical Health Co. stand at World Health Expo"),
  imh2: photo("imh-2-tall", "Visitors at the International Medical Health Co. stand"),
  ellavysse1: photo("ellavysse-1-tall", "Ellavysse mall kiosk with lit display shelves"),
  ellavysse2: photo("ellavysse-2", "Round lit arch of the Ellavysse mall kiosk"),
  ellavysse2Tall: photo("ellavysse-2-tall", "Round lit arch of the Ellavysse mall kiosk"),
  ellavysse3: photo("ellavysse-3", "Ellavysse kiosk in a shopping mall"),
  ellavysse4: photo("ellavysse-4-tall", "Ellavysse kiosk counter and arch"),
  aluminum1: photo("aluminum-touch-1", "3D design of the Aluminum Touch exhibition stand"),
  aluminum2: photo("aluminum-touch-2-tall", "3D design of the Aluminum Touch exhibition stand"),
  seashore1: photo("seashore-1-tall", "3D design of the Seashore stand, front view"),
  seashore2: photo("seashore-2", "3D design of the Seashore stand, corner view"),
  seashore2Tall: photo("seashore-2-tall", "3D design of the Seashore stand, corner view"),
  seashore3: photo("seashore-3-tall", "3D design of the Seashore stand from above"),
  seashore4: photo("seashore-4-tall", "3D design of the Seashore stand, reception side"),
  gitex: photo("gitex-1", "Concept car surrounded by visitors at GITEX Global"),
};

const everyPhoto = [
  photos.bosnia2, photos.ellavysse2Tall, photos.hotpack2, photos.seashore3, photos.imh2, photos.aluminum2,
  photos.bosnia4, photos.ellavysse3, photos.hotpackDesign, photos.seashore4, photos.bosnia1, photos.ellavysse1,
  photos.hotpack1, photos.seashore2Tall, photos.imh1Tall, photos.aluminum1, photos.bosnia3, photos.ellavysse4, photos.seashore1,
];

export const site = {
  brand: {
    name: "Evora Events & Media",
    short: "Evora",
    logo: "/media/logo-mark.webp", // cut from the end card of the World Health Expo film
    wordmark: ["Evora", "Events & Media"] as [string, string],
    tagline: "Events. Exhibitions. Media.",
    regions: ["Saudi Arabia", "UAE", "India"],
    email: "info@evoraeventsmedia.com",
    phones: [
      { label: "India", display: "+91 8086 883 885", href: "tel:+918086883885" },
      { label: "KSA", display: "+966 53 287 7482", href: "tel:+966532877482" },
    ],
    url: "http://localhost:3000", // TODO: live domain, used for social sharing tags
  },

  audio: "/media/ambient.m4a",

  nav: {
    cta: { label: "Start a project", href: "#contact" },
    links: [
      { label: "Home", href: "#home" },
      { label: "Gallery", href: "#gallery" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Films", href: "#films" },
      { label: "Contact", href: "#contact" },
    ],
  },

  loader: {
    ring: "Click to enter",
    withAudio: "Enter with audio",
    withoutAudio: "Enter without sound",
    flashes: [photos.bosnia2, photos.hotpack2, photos.ellavysse2, photos.aluminum1, photos.imh2],
  },

  hero: {
    // Keep each line to about 6 characters: on mobile the type is 32vw tall.
    title: ["Look", "twice"] as [string, string],
    intro: "We design, build and film exhibition stands and events across Saudi Arabia, the UAE and India.",
    video: {
      desktop: "/media/showreel.mp4",
      mobile: "/media/showreel-mobile.mp4",
      poster: "/media/showreel-poster.jpg",
      posterMobile: "/media/showreel-mobile-poster.jpg",
    },
    strip: everyPhoto,
  },

  statement: {
    first: "Most stands get walked past.",
    second: ["We design and build", "the ones people walk into"] as [string, string],
  },

  gallery: {
    screenLabel: "Scroll to view",
    featured: [
      { name: "Bosnia & Herzegovina Pavilion", category: "JTTX 2026, Jeddah", image: photos.bosnia3 },
      { name: "Hotpack", category: "Exhibition stand", image: photos.hotpack2 },
      { name: "Aluminum Touch", category: "Stand design", image: photos.aluminum1 },
      { name: "International Medical Health Co.", category: "World Health Expo, Dubai", image: photos.imh1Tall },
      { name: "Ellavysse", category: "Mall kiosk", image: photos.ellavysse2 },
      { name: "Seashore", category: "Stand design", image: photos.seashore2 },
    ],
    thumbs: everyPhoto,
    headline: ["From sketch", "to show floor"] as [string, string],
    body: "Country pavilions, trade show stands and mall kiosks. Some pictures show finished builds, others the 3D designs we start from.",
    cta: { label: "View all projects", href: "#projects" },
  },

  quote: {
    text: "Floor space can be rented. Attention has to be built", // the red square is the full stop
    cta: { label: "Tell us yours", href: "#contact" },
  },

  process: ["Brief", "Design", "Fabrication", "Installation", "Showtime"],

  services: {
    linkLabel: "View services",
    items: [
      { label: "[ On the show floor ]", title: "Exhibitions", description: "Stands and country pavilions, designed around your brand and built for the hall.", image: photos.imh2, href: "#contact" },
      { label: "[ In the room ]", title: "Events", description: "Planning and on site delivery, with film coverage of the day.", image: photos.gitex, href: "#contact" },
      { label: "[ In the workshop ]", title: "Fabrication", description: "Joinery, shelving, graphics and lighting for stands and retail kiosks.", image: photos.hotpack1, href: "#contact" },
      { label: "[ Out in public ]", title: "Advertising", description: "Branded displays, illuminated signs and films that carry your message.", image: photos.ellavysse2Tall, href: "#contact" },
    ],
  },

  projects: {
    headline: "Selected work",
    cta: { label: "Start a project", href: "#contact" },
    items: [
      { name: "Bosnia & Herzegovina", category: "Country pavilion", image: photos.bosnia1 },
      { name: "Hotpack", category: "Exhibition stand", image: photos.hotpack2 },
      { name: "Ellavysse", category: "Mall kiosk", image: photos.ellavysse2 },
      { name: "Aluminum Touch", category: "Stand design", image: photos.aluminum1 },
      { name: "IMH", category: "World Health Expo", image: photos.imh1 },
      { name: "Seashore", category: "Stand design", image: photos.seashore2 },
      { name: "Hotpack", category: "Stand design", image: photos.hotpackDesignWide },
      { name: "Bosnia & Herzegovina", category: "Country pavilion", image: photos.bosnia4 },
      { name: "Ellavysse", category: "Mall kiosk", image: photos.ellavysse3 },
    ],
  },

  /**
   * Built as the testimonial section. It shows project films until there are real client quotes.
   * To switch: set `word` to "Testimonial", put each client's words in `text`, "Name | Role" in
   * `meta`, and a number in `stat.value` (numbers count up, text stays as written).
   */
  films: {
    word: "Exhibitions",
    tags: ["On site", "By Evora", "Press play"],
    items: [
      { text: "Bosnia & Herzegovina Pavilion at the Jeddah International Travel & Tourism Exhibition", meta: "JTTX 2026", loop: "/media/film-bosnia-loop.mp4", video: "/media/film-bosnia.mp4", poster: "/media/film-bosnia.jpg", stat: { value: "Jeddah" as string | number, suffix: "", label: "Country pavilion" } },
      { text: "International Medical Health Co. stand, designed and built for World Health Expo", meta: "World Health Expo 2026", loop: "/media/film-whx-loop.mp4", video: "/media/film-whx.mp4", poster: "/media/film-whx.jpg", stat: { value: "Dubai", suffix: "", label: "Exhibition stand" } },
      { text: "Hotpack stand, a full custom build with joinery, shelving, graphics and lighting", meta: "Gulfood 2026", loop: "/media/film-hotpack-loop.mp4", video: "/media/film-hotpack.mp4", poster: "/media/film-hotpack.jpg", stat: { value: "Dubai", suffix: "", label: "Exhibition stand" } },
      { text: "Cars, robots and crowds, filmed on the floor at GITEX Global", meta: "GITEX Global 2026", loop: "/media/film-gitex-loop.mp4", video: "/media/film-gitex.mp4", poster: "/media/film-gitex.jpg", stat: { value: "Dubai", suffix: "", label: "Event film" } },
    ],
  },

  footer: {
    kicker: "Got a project idea?",
    // Add { label, href } for each profile. The list stays hidden while it is empty.
    socials: [] as { label: string; href: string }[],
    promo: { title: "Have a show coming up?", body: "Send us the hall, the dates and your floor plan.", cta: "Write to us", image: photos.bosnia3 },
    legal: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
    ],
  },

  meta: {
    title: "Evora Events & Media | Exhibition stands and events",
    description: "Exhibition stands, events, fabrication and advertising in Saudi Arabia, the UAE and India.",
  },
};

export const mailto = `mailto:${site.brand.email}`;
