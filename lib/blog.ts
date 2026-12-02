/* ── Blog posts ───────────────────────────────────────────────
   To add a post, copy one entry below and change it. Newest date shows first.

   body uses simple formatting:
     ## Heading            → section heading (also listed in "In this article")
     - item                → bullet list (consecutive lines)
     1. item               → numbered list
     > text                → pull quote
     **bold**  [link text](/services/propxr)
     A blank line starts a new paragraph.

   service: the related service slug — adds a "related service" card and pre-selects it
   in the enquiry form. img: a file in public/img.                                     */

export type Post = {
  slug: string;
  title: string;
  /** Shorter title for Google results (aim for ≤ 46 characters). Defaults to `title`. */
  seoTitle?: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  category: string;
  img: string;
  imgPos?: string;
  service?: string;
  author?: string;
  body: string;
};

export const posts: Post[] = [
  {
    slug: 'vr-walkthrough-vs-sample-flat',
    title: 'Sample flat or VR walkthrough? Letting buyers walk a home that doesn’t exist yet',
    seoTitle: 'VR Walkthrough vs Sample Flat for Pre-Launch',
    excerpt:
      'A sample flat shows one unit, in one finish, in one place. Here’s where VR walkthroughs fit in a pre-launch sales plan — and where a physical sample flat still earns its keep.',
    date: '2026-12-03',
    category: 'VR & Sales',
    img: 'vr-headset.jpg',
    imgPos: '50% 30%',
    service: 'vr-walkthroughs',
    body: `
For most buyers, a floor plan is a puzzle. They can read the room sizes, but they can’t feel them — how bright the living room is at four in the afternoon, whether the balcony really fits a dining table, what the view from the 18th floor looks like. That gap between drawing and feeling is where hesitation lives, and hesitation is what slows a launch down.

The traditional answer is a sample flat. It works — people trust what they can stand in. But it comes with limits that matter more on a pre-launch project than on almost any other.

## What a sample flat can’t do

- **It shows one unit.** If the project has a 2 BHK, a 3 BHK and a penthouse, buyers of the other types are still imagining.
- **It shows one finish.** Upgrade options and alternate layouts stay on paper.
- **It’s fixed to one place.** NRI buyers, out-of-town investors and channel partners in other cities never see it.
- **It takes time.** It has to be designed, built and furnished before it can sell anything — often while the launch clock is already running.

## What a VR walkthrough adds

A VR walkthrough recreates the property from your architectural drawings, so buyers can put on a headset and move through it at true scale: the entrance lobby, the apartment, the amenities, the view.

- **Every unit type, not just one.** Buyers walk the exact configuration they’re considering.
- **Before construction starts.** It’s built from drawings, so it can be ready for pre-launch.
- **Design options on demand.** Switch finishes or layouts in the same session instead of describing them.
- **Portable.** The same experience runs in your sales office, at an exhibition stall or a channel partner’s office.

> Buyers don’t commit to square feet. They commit to a home they can picture themselves living in.

## So which one do you need?

It isn’t always either/or. Many developers use VR as the primary experience in a compact sales office and build a sample flat later, once construction is far enough along. Others skip the sample flat entirely for towers where the unit mix is wide or the site isn’t ready for visitors.

A simple way to decide:

1. **If the site can’t host visitors yet**, VR lets you start selling without waiting.
2. **If you have several unit types**, VR covers all of them for the effort of one.
3. **If many buyers are remote**, pair VR with a [digital sales kit](/services/digital-sales-kit) so the experience travels.
4. **If you already have a sample flat**, VR extends it to the units and amenities it can’t show.

## How we build it

We start from your drawings and design intent, model the property, light and furnish it, and test the experience in a headset before it goes into your sales office. You review it at agreed milestones, so there are no surprises at handover.

If you’re planning a launch or a new sales office, [tell us about the project](#contact) and we’ll recommend a scope that fits it.
`,
  },
  {
    slug: 'digital-sales-kit-checklist',
    title: 'What belongs in a digital sales kit — and why one link beats ten attachments',
    seoTitle: 'What Goes in a Real Estate Digital Sales Kit',
    excerpt:
      'Brochure PDF, floor plans, a video, a location map, a price sheet request… sent as separate files on WhatsApp. A digital sales kit puts the whole project behind one link. Here’s what to include.',
    date: '2026-12-03',
    category: 'Marketing',
    img: 'dsk-desktop.jpg',
    service: 'digital-sales-kit',
    body: `
Picture how a project usually reaches a buyer’s phone: a brochure PDF that’s too large to open on mobile data, three floor plan images, a walkthrough video link, a location pin and a voice note from the sales executive. Each arrives separately, and by the next day half of it is buried in the chat.

A digital sales kit replaces that with a single link that opens a complete, branded showcase of the project — on a phone, a laptop or the big screen in your sales office.

## Why one link works better

- **Nothing gets lost.** Everything about the project lives in one place the buyer can come back to.
- **It looks the same every time.** Every channel partner and sales executive shares the same, current version — no outdated brochures in circulation.
- **It’s easy to forward.** Buyers share one link with family members who are part of the decision.
- **It updates without resending.** Change a floor plan or add construction photos once, and every link shows the latest.

## What to include

A good kit answers the questions a buyer would otherwise call you about.

1. **The project at a glance** — name, location, configuration and the one line that sums up why it’s special.
2. **3D interior tours** — let buyers move through the apartments room by room.
3. **Floor plans and unit layouts** — clear, zoomable and labelled.
4. **Amenities** — shown, not just listed.
5. **Video walkthrough** — the cinematic version of the story; see [video walkthroughs](/services/video-walkthroughs).
6. **Location and connectivity** — what’s nearby and how long it takes to get there.
7. **The brochure** — available to download for those who still want a PDF.
8. **A clear next step** — call, WhatsApp or book a site visit, right from the kit.

> The best sales kit is the one a buyer forwards to their family without being asked.

## Who uses it

Sales teams use it in follow-ups, channel partners use it to pitch in other cities, and NRI buyers use it to explore a project they may not visit until possession. It also works on the screens in your sales office, so the in-person and remote experience match.

## Getting started

A sales kit is built from material you mostly already have — drawings, renders, brochure content — plus the interactive pieces we create. If you’d like to see what yours could include, [share your project details](#contact) and we’ll put together a recommended scope.
`,
  },
  {
    slug: 'drone-shoot-planning',
    title: 'Planning a drone shoot for your project: what to capture at every stage',
    seoTitle: 'Real Estate Drone Shoots: What to Capture',
    excerpt:
      'Aerial footage isn’t only for the finished tower. From an empty plot to handover, here’s what a drone can capture at each stage — and how to plan a shoot that’s actually useful to your sales team.',
    date: '2026-12-03',
    category: 'Guides',
    img: 'drone-aerial.jpg',
    imgPos: '50% 60%',
    service: 'drone-shoots',
    body: `
Most developers think of a drone shoot once the building is finished. But some of the most useful aerial footage is captured long before that — when buyers are deciding whether to trust the location and the progress.

## Before construction: sell the location

At pre-launch, the building doesn’t exist yet, but the neighbourhood does. Aerial footage shows what a map can’t: the green cover, the open views, the road network and how close the schools, offices and stations really are.

- **Location and connectivity shots** that trace the route to key landmarks.
- **View studies** from the height of future floors, so buyers can see what they’ll see.
- **Plot footage** that can later be combined with 3D renders of the finished building.

## During construction: show progress

Under-construction buyers want reassurance. Regular aerial updates turn “work is going on” into something they can see.

- **Periodic progress flights** from the same angles, so changes are easy to compare.
- **Short clips for social media and investor updates.**
- **Material for your [digital sales kit](/services/digital-sales-kit)**, so every buyer sees the latest status.

## At completion: tell the full story

Once the project is complete, the drone captures the finished architecture, landscaping and amenities from angles no ground camera can reach — the hero footage for your launch film and [video walkthrough](/services/video-walkthroughs).

> Repeat the same flight paths at every stage, and your progress updates practically edit themselves.

## How to plan a useful shoot

1. **Decide where the footage will be used** — website, social media, sales office screens or a film. That decides formats and lengths.
2. **List the must-have shots** — the facade, the approach road, the view, the amenities, the nearest landmarks.
3. **Pick the light** — early morning and late afternoon light flatters most buildings.
4. **Check permissions early** — airspace zones and site permissions vary by location, so we confirm what’s needed before scheduling the flight.
5. **Plan for weather** — keep a backup date, especially during the monsoon.

## What you receive

Edited aerial video, still photographs and short cut-downs ready for social media. If you’re planning a shoot — or a series of progress updates — [tell us about the site](#contact) and we’ll suggest a shot list.
`,
  },
  {
    slug: 'how-to-brief-a-visualization-studio',
    title: 'How to brief a 3D visualization studio (and get an accurate quote faster)',
    seoTitle: 'How to Brief a 3D Visualization Studio',
    excerpt:
      'The quality of a quote depends on the quality of the brief. Here’s what to share with a visualization studio so you get a clear scope, a realistic timeline and fewer revisions.',
    date: '2026-12-03',
    category: 'Guides',
    img: 'studio-desk.jpg',
    body: `
Whether you need a VR walkthrough, an interactive 3D experience, a film or a brochure, the first conversation with a visualization studio sets the tone for the whole project. A clear brief gets you a clear quote — and a smoother project after that.

## Start with the goal, not the deliverable

Before listing what you want made, say what it needs to achieve.

- **Launching a project?** You’ll need material ready before the launch date.
- **Setting up a sales office or experience centre?** Immersive formats like VR and interactive 3D come into play.
- **Supporting remote sales?** Shareable formats like a sales kit or a video matter most.

The goal helps the studio recommend the right mix — sometimes that’s fewer deliverables than you expected.

## What to share

1. **Drawings** — architectural plans, elevations and sections. CAD or PDF both work to start.
2. **Design intent** — interior moodboards, material and finish choices, landscape plans. If they aren’t final, say so.
3. **The unit mix** — which apartment types matter most to sales.
4. **Where it will be used** — sales office, website, social media, exhibitions, print.
5. **Key dates** — launch, exhibition or sales office opening.
6. **Brand guidelines** — logo, colours, fonts and the project name.

## What to expect back

A good studio should come back with a recommended scope, the deliverables, a timeline mapped to your dates, and the points where you’ll review the work. If any of those are missing, ask.

> A clear brief doesn’t need every answer. It needs to be honest about which answers aren’t ready yet.

## Common pitfalls

- **Changing the design midway.** Plan for it — tell the studio which parts are still open.
- **Too many reviewers.** Agree on who signs off before work starts.
- **Leaving it too late.** Immersive and interactive work needs time; start the conversation early.

## Ready when you are

You don’t need everything above to start a conversation. [Send us what you have](#contact) — even just the project location and your launch date — and we’ll help fill in the rest.
`,
  },
];

export const postBySlug: Record<string, Post> = Object.fromEntries(posts.map((p) => [p.slug, p]));

/** Newest first. */
export const sortedPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date) || posts.indexOf(a) - posts.indexOf(b));

export const readingTime = (p: Post) => Math.max(1, Math.round(p.body.split(/\s+/).length / 220));

export const formatDate = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

/** Section headings, for the "In this article" list. */
export const headingsOf = (p: Post) =>
  p.body
    .split('\n')
    .filter((l) => l.startsWith('## '))
    .map((l) => l.slice(3).trim());
