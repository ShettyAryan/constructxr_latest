// ─────────────────────────────────────────────────────────────
// ConstructXR — all site content lives here. Edit and save;
// every page (home + service pages) is generated from this file.
// ─────────────────────────────────────────────────────────────

export type Service = {
  slug: string;
  name: string;
  sub?: string;
  short: string;
  headline: string[];
  kicker?: string;
  intro: string;
  quote?: string[];
  img: string;
  imgPos: string;
  fit: 'cover' | 'contain';
  capsLabel: string;
  caps: string[];
  benefits: string[][];
  gallery?: { img: string; cap: string }[];
  processHead: string[];
  processIntro: string;
  steps: string[][];
  price: string;
  unit: string;
  priceNote: string;
  includesLabel: string;
  includes: string[];
  faqs: string[][];
};

export const company = {
  name: 'ConstructXR',
  url: 'https://www.constructxr.in',
  email: 'constructxr@gmail.com',
  phones: ['91520 13021', '76780 88949'],
  whatsapp: '919152013021', // country code + number, digits only
  tagline: 'Experience before you build.',
  description:
    'ConstructXR is a proptech and visualization studio. VR walkthroughs, PropXR interactive archviz, digital sales kits, drone shoots, video walkthroughs and brochure design for real estate developers and architects.',
};

export const services: Service[] = [
  {
    slug: 'vr-walkthroughs',
    name: 'VR Walkthroughs',
    short: 'Experience the property before it’s built.',
    headline: ['Experience It Before It’s', 'Built.'],
    intro:
      'We create immersive, hyper-realistic VR walkthroughs that bring entire developments to life — recreating the complete property in an interactive virtual environment. Let your customers experience what they’re buying, even before it’s built.',
    img: 'vr-headset.jpg',
    imgPos: '50% 30%',
    fit: 'cover',
    capsLabel: 'Capabilities',
    caps: [
      'Multiple apartment layouts',
      'Interior variations',
      'Lobbies and landscapes',
      'Lifestyle amenities',
      'The complete property, in VR',
    ],
    benefits: [
      ['Sell before the show flat exists', 'Buyers put on a headset and stand inside their future home — no sample flat, no site visit, no waiting for construction to catch up.'],
      ['Every layout, one headset', 'Switch between apartment layouts and interior variations in the same session, so each customer sees the exact home they are considering.'],
      ['Scale people can feel', 'Room sizes, ceiling heights and views are understood instantly in VR — the questions a floor plan can never quite answer.'],
    ],
    gallery: [
      { img: 'vr-headset.jpg', cap: 'In the sales office — guided headset session' },
      { img: 'vr-bedroom.jpg', cap: 'Live — stereo headset view' },
    ],
    processHead: ['From Drawings to', 'Headset.'],
    processIntro: 'Four steps — from your DWG drawings to the entire property, recreated in VR.',
    steps: [
      ['Drawings', 'We take the DWG file of your requested area.'],
      ['Your taste', 'We understand your taste with your architect.'],
      ['Modelling', 'We model the property according to your taste.'],
      ['VR build', 'We create the entire property in VR.'],
    ],
    price: '₹2 Lakh',
    unit: 'per project',
    priceNote: 'Final quote shaped by scale, scope and timelines. Additional deliverables available on request.',
    includesLabel: 'Includes',
    includes: ['Any one room variation', '2 amenities', 'Lobby / reception', 'Exterior', '1 VR headset included'],
    faqs: [
      ['Do we need to buy our own VR headset?', 'No. One VR headset is included with the starting package, so your sales team can begin demonstrating as soon as the build is delivered.'],
      ['What do you need from us to begin?', 'The DWG file of the area you want recreated. We then sit with your architect to understand the look, materials and mood you have in mind.'],
      ['Can we add more rooms or amenities later?', 'Yes. The starting package covers one room variation, two amenities, the lobby and the exterior. Additional layouts, variations and amenities are quoted on request.'],
    ],
  },
  {
    slug: 'propxr',
    name: 'PropXR',
    short: 'Interactive, real-time property experiences.',
    headline: ['Architecture.', 'Brought to Life.'],
    kicker: 'Interactive architectural visualization',
    intro:
      'PropXR transforms your property into interactive, real-time experiences. Explore your entire property through immersive touch-enabled displays — from apartment interiors and multiple design configurations to amenities, towers and surrounding landscapes.',
    quote: ['With intuitive navigation and stunning 3D visuals, customers can interact with every aspect of a project and make', 'more informed decisions.'],
    img: 'propxr-tablet.jpg',
    imgPos: '50% 45%',
    fit: 'contain',
    capsLabel: 'What customers explore',
    caps: [
      'Touch-enabled displays',
      'Apartment interiors',
      'Multiple design configurations',
      'Amenities and towers',
      'Surrounding landscapes',
    ],
    benefits: [
      ['The whole project at a fingertip', 'Towers, amenities and the neighbourhood sit in one real-time model that customers can spin, zoom and tap through on their own.'],
      ['Location, made obvious', 'Important places in the vicinity are mapped around your project, so connectivity sells itself instead of being explained.'],
      ['One build, every screen', 'Delivered on a web-based link — run it on the experience-centre touch display, a tablet at a site visit or a laptop in a meeting.'],
    ],
    processHead: ['From Plans to', 'Platform.'],
    processIntro: 'From your DWG drawings and surrounding locations to an interactive setup on a web-based link.',
    steps: [
      ['Drawings', 'We take the DWG file of your requested area.'],
      ['Vicinity', 'We understand all the important locations in the vicinity.'],
      ['Modelling', 'We model the property according to your taste.'],
      ['Interactive setup', 'We create an interactive setup on a web-based link.'],
    ],
    price: '₹3.5 Lakh',
    unit: 'per project',
    priceNote: 'Hosting charges not included. Final quote shaped by scale, scope and timelines. Additional deliverables available on request.',
    includesLabel: 'Includes',
    includes: ['Single building exterior', '6 amenities', '3 km radius of surroundings', 'Day and night view'],
    faqs: [
      ['How do customers access PropXR?', 'Through a web-based link. It is built for touch-enabled displays and also runs on tablets and laptops.'],
      ['Is hosting included in the price?', 'No — hosting is charged separately. We will share the hosting cost along with your final quote.'],
      ['How much of the surroundings do you model?', 'The starting package covers a 3 km radius around the project with day and night views. A wider radius can be quoted on request.'],
    ],
  },
  {
    slug: 'digital-sales-kit',
    name: 'Digital Sales Kit',
    sub: 'Includes 3D interior tours',
    short: 'Everything your customers need, in one link.',
    headline: ['Everything Your Customers Need.', 'One Link.'],
    intro:
      'A complete property showcase, accessible through a single shareable link — interactive 3D tours of apartments and amenities, video walkthroughs, layout plans and project brochures in one seamless, web-based experience. Designed for effortless sharing and convenient access across devices.',
    img: 'dsk-desktop.jpg',
    imgPos: '50% 50%',
    fit: 'cover',
    capsLabel: 'Inside every kit',
    caps: [
      'Interactive 3D property tours',
      'Amenity exploration',
      'Video walkthroughs',
      'Floor plans and layouts',
      'Digital brochures',
      'Shareable web-based experience',
    ],
    benefits: [
      ['One link replaces the folder', 'No more scattered PDFs, videos and drive links. Your sales team shares a single URL on WhatsApp and the customer has everything.'],
      ['Explore every detail, from anywhere', 'Interactive 3D interior tours are built into every kit, so out-of-town and NRI buyers can walk the apartment without visiting the site.'],
      ['Works on any device', 'Web-based, with nothing to install — it opens on a phone, a tablet or a desktop in the sales lounge.'],
    ],
    gallery: [
      { img: 'dsk-desktop.jpg', cap: 'Project home — rooms, amenities and floor plans' },
      { img: 'dsk-360.jpg', cap: '360° · Living dining' },
      { img: 'dsk-tablet.jpg', cap: 'Interior tour on tablet' },
    ],
    processHead: ['From Assets to', 'One Link.'],
    processIntro: 'We model your interiors, then bring them together with your other assets in one web-based experience.',
    steps: [
      ['Drawings', 'We take the DWG file of your requested area.'],
      ['Your taste', 'We understand your taste with your architect.'],
      ['Interior modelling', 'We model the interior according to your taste.'],
      ['Web experience', 'We create a web-based experience, with your other assets included.'],
    ],
    price: '₹2 Lakh',
    unit: 'per project',
    priceNote: 'Final quote shaped by scale, scope and timelines. Additional deliverables available on request.',
    includesLabel: 'Includes',
    includes: ['Any one room variation', '2 amenities', 'Brochure and layout plan integration (provided by builder)'],
    faqs: [
      ['What is inside a Digital Sales Kit?', 'Interactive 3D tours of apartments and amenities, video walkthroughs, floor plans and layouts, and your digital brochure — all behind one shareable link.'],
      ['We already have a brochure and layout plans. Can you use them?', 'Yes. Brochure and layout plan integration is included — you provide the files and we build them into the experience.'],
      ['Does the customer need to install an app?', 'No. The kit is web-based and opens in the browser on phones, tablets and desktops.'],
    ],
  },
  {
    slug: 'drone-shoots',
    name: 'Drone Shoots',
    short: 'Give your project the perspective it deserves.',
    headline: ['Give Your Project the', 'Perspective It Deserves.'],
    intro:
      'Professional aerial photography and videography — from property overviews and construction progress to surrounding landscapes and location highlights. Cinematic visuals that showcase your development, its scale and its surroundings.',
    img: 'drone-aerial.jpg',
    imgPos: '50% 60%',
    fit: 'cover',
    capsLabel: 'What we capture',
    caps: [
      'Property overviews',
      'Construction progress',
      'Surrounding landscapes',
      'Location highlights',
      'Aerial photography and videography',
    ],
    benefits: [
      ['Show the scale', 'An aerial view communicates the size of your land parcel and development in a way no ground-level photograph can.'],
      ['Prove the location', 'We map the highlights around your project — the places that matter to buyers — and build them into the film.'],
      ['The view, before the tower', 'With superimposition, your planned building is placed into real aerial footage of the site.'],
    ],
    processHead: ['From Brief to', 'Airborne.'],
    processIntro: 'We study your land parcel and its surroundings, then shoot and deliver a well-edited video.',
    steps: [
      ['Land parcel', 'We understand your entire land parcel.'],
      ['Property highlights', 'We locate all important property locations to highlight.'],
      ['Vicinity highlights', 'We locate all vicinity locations to highlight.'],
      ['Shoot & edit', 'We shoot and provide a well-edited video.'],
    ],
    price: '₹1.5 Lakh',
    unit: 'per project',
    priceNote: 'Final quote shaped by scale, scope and timelines. Additional deliverables available on request.',
    includesLabel: 'Includes',
    includes: ['5 km radius location coverage', '1 superimposition', 'Complete edited video'],
    faqs: [
      ['What do we receive at the end?', 'A complete, edited video covering your property and the location highlights within a 5 km radius, including one superimposition.'],
      ['Can you shoot a project that is still under construction?', 'Yes. Construction progress is one of the things we shoot most often, alongside property overviews and location films.'],
      ['Can we get more than one superimposition?', 'Yes. One is included in the starting package; additional superimpositions are available on request.'],
    ],
  },
  {
    slug: 'video-walkthroughs',
    name: 'Video Walkthroughs',
    short: 'A captivating visual journey through every space.',
    headline: ['Spaces in', 'Motion.'],
    intro:
      'Bring your property to life through cinematic 3D video walkthroughs — taking viewers through apartment interiors, amenities and the overall development with realistic visuals, smooth transitions and engaging storytelling.',
    img: 'video-main.jpg',
    imgPos: '50% 50%',
    fit: 'cover',
    capsLabel: 'What the film covers',
    caps: ['Interiors', 'Amenities', 'Development', 'Storytelling'],
    benefits: [
      ['A film for every channel', 'One walkthrough powers your launch event, sales-lounge screen, social media and WhatsApp follow-ups.'],
      ['You approve the story first', 'We share the script and flow before production begins, so the film is built to your specification — not ours.'],
      ['Realistic, not rendered-looking', 'Cinematic lighting, smooth camera moves and real-world detail make an unbuilt project feel already lived-in.'],
    ],
    gallery: [
      { img: 'video-main.jpg', cap: 'Sc. 02 — Lobby arrival' },
      { img: 'video-1.jpg', cap: 'Sc. 01 — Arrival' },
      { img: 'video-2.jpg', cap: 'Sc. 03 — Amenities' },
      { img: 'video-3.jpg', cap: 'Sc. 04 — Residence' },
    ],
    processHead: ['From Script to', 'Screen.'],
    processIntro: 'Every video follows a shared script and flow, created to your specification.',
    steps: [
      ['Drawings', 'We take the DWG file of your requested area.'],
      ['Your taste', 'We understand your taste with your architect.'],
      ['Script & flow', 'We share the script and flow of the video.'],
      ['Video creation', 'We create the entire video according to your specification.'],
    ],
    price: '₹1 Lakh',
    unit: 'per minute',
    priceNote: 'Final quote shaped by scale, scope and timelines. Additional deliverables available on request.',
    includesLabel: 'How it’s priced',
    includes: ['Priced per minute of final video', 'Script and flow shared before production', 'Created to your specification'],
    faqs: [
      ['How is a video walkthrough priced?', 'Per minute of final video, starting from ₹1 Lakh per minute. The final quote depends on scale, scope and timelines.'],
      ['Do we get to review the video before it is made?', 'Yes. We share the script and the flow of the video with you before production starts.'],
      ['What do you need from us?', 'The DWG file of the area to be shown, and time with your architect so we understand the taste and finish you want on screen.'],
    ],
  },
  {
    slug: 'brochure-design',
    name: 'Brochure Design',
    short: 'A brochure worth exploring.',
    headline: ['Make a Lasting', 'First Impression.'],
    intro:
      'Professionally designed property brochures that bring your project’s vision to life — compelling layouts, high-quality visuals and clear communication showcasing features, amenities, floor plans and key details in a premium format.',
    img: 'brochure-print.jpg',
    imgPos: '50% 40%',
    fit: 'contain',
    capsLabel: 'What goes in',
    caps: ['Project features', 'Amenities', 'Floor plans', 'Key details', 'Print and digital editions'],
    benefits: [
      ['Print or digital — or both', 'We start by understanding where the brochure will live, then design for that format rather than adapting one into the other.'],
      ['Options, not a single take', 'You receive 3–4 design variations to react to, so the final brochure is chosen rather than accepted.'],
      ['Hold it before you order it', 'One complimentary print of the final brochure lets you judge the look and feel in hand before a full print run.'],
    ],
    gallery: [
      { img: 'brochure-print.jpg', cap: 'Fig. A — Print edition' },
      { img: 'brochure-digital.jpg', cap: 'Fig. B — Digital edition' },
    ],
    processHead: ['From Content to', 'Print.'],
    processIntro: 'Print or digital — designed around your taste, refined through variations, and finished with a complimentary print.',
    steps: [
      ['Format', 'We understand if the brochure is digital or print.'],
      ['Your taste', 'We understand your taste for design and material.'],
      ['Variations', 'We provide 3–4 iterations of design variations.'],
      ['Final print', 'We provide one complimentary print of the final brochure.'],
    ],
    price: '₹1.5 Lakh',
    unit: 'per project',
    priceNote: 'Final quote shaped by scale, scope and timelines. Additional deliverables available on request.',
    includesLabel: 'Includes',
    includes: [
      'Asset library usage for the project (no external library cost borne by builder)',
      'One final printed brochure for look and feel',
    ],
    faqs: [
      ['Do you design print and digital brochures?', 'Both. The first step is understanding whether your brochure is digital or print, and we design for that format.'],
      ['How many design options will we see?', 'We provide 3–4 iterations of design variations before the brochure is finalised.'],
      ['Do we pay extra for stock images or assets?', 'No. Asset library usage for the project is included — there is no external library cost for the builder.'],
    ],
  },
];

export const packages = [
  {
    name: 'Project Marketing Kit',
    price: '₹4 Lakh',
    blurb: 'The essentials to launch and market a project.',
    items: ['brochure-design', 'video-walkthroughs', 'drone-shoots'],
  },
  {
    name: 'Sales Center Kit',
    price: '₹6 Lakh',
    blurb: 'Everything your sales team shares, shows and sends.',
    items: ['brochure-design', 'video-walkthroughs', 'drone-shoots', 'digital-sales-kit'],
  },
  {
    name: 'Experience Center Kit',
    price: '₹9 Lakh',
    blurb: 'A full immersive setup for your experience centre.',
    items: ['vr-walkthroughs', 'propxr', 'drone-shoots', 'video-walkthroughs'],
  },
];

export const homeFaqs = [
  ['What do you need from us to get started?', 'For most services, the DWG file of the area you want visualised. We then sit with your architect to understand your taste — materials, mood and finish — before we model anything. For drone shoots, we start by understanding your land parcel and the locations worth highlighting.'],
  ['Our project hasn’t started construction. Can you still visualise it?', 'Yes — that is exactly what we do. VR walkthroughs, PropXR, 3D interior tours and video walkthroughs are all built from your drawings, so customers can experience the space before it is built.'],
  ['How is pricing decided?', 'Every service has a starting price, listed on its page. The final quote is shaped by scale, scope and timelines, and additional deliverables are available on request.'],
  ['Can we combine services?', 'Yes. We offer three bundled kits — Project Marketing Kit (₹4 Lakh onwards), Sales Center Kit (₹6 Lakh onwards) and Experience Center Kit (₹9 Lakh onwards) — or we can put together a custom combination.'],
  ['How do customers access the interactive experiences?', 'PropXR and the Digital Sales Kit are delivered as web-based links that open on phones, tablets, laptops and touch displays. VR walkthroughs run on a VR headset, and one headset is included in the starting package.'],
  ['Who do you work with?', 'Real estate developers, architects and property brands who want customers to understand and feel a space before it exists.'],
];

export const pad = (n: number) => String(n).padStart(2, '0');
export const tel = (p: string) => '+91' + p.replace(/\s/g, '');
export const bySlug: Record<string, Service> = Object.fromEntries(services.map((s) => [s.slug, s]));
