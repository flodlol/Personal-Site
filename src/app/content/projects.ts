export type ProjectLink = {
  href: string;
  label: string;
};

export type ProjectModal = {
  paragraphs?: string[];
  content?: ProjectModalContentBlock[];
};

export type ProjectModalContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      browser?: {
        title?: string;
        url: string;
      };
    }
  | {
      type: "reelGallery";
      items: {
        href: string;
        src: string;
        alt: string;
        width: number;
        height: number;
        likes: string;
        comments: string;
        views: string;
      }[];
    };

export type Project = {
  id: string;
  title: string;
  period?: string;
  stack?: string | string[];
  /** Plain "what it is" line for the homepage list. */
  summary: string;
  /** Personal one-liner, used as the lead in the drawer. */
  description: string;
  link?: ProjectLink;
  links?: ProjectLink[];
  repo?: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    darkMark?: boolean;
  };
  showLogoOnCard?: boolean;
  showLogoInModal?: boolean;
  featured?: boolean;
  badge?: string;
  highlights?: string[];
  featuredImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    url?: string;
  };
  /** The site's link preview image, shown in the hover card. */
  ogImage?: { src: string; alt: string };
  modal?: ProjectModal;
};

export const currentProjects: Project[] = [
  {
    id: "study-track",
    title: "Study-Track",
    period: "October 2025 - Now",
    stack: ["React (Vite)", "Firebase", "Stripe"],
    summary: "A study planner and tracker for students, used by over 20k people.",
    description:
      "Solo founder of Study-Track, now past 20k users, and a side project that turned into a real business. Product, engineering, support, and marketing are all me.",
    featured: true,
    badge: "Solo founder · 20k+ users",
    highlights: ["Product", "Engineering", "Support", "Marketing"],
    featuredImage: {
      src: "/study-track/og-home.png",
      alt: "Study-Track og image",
      width: 1200,
      height: 630,
      url: "study-track.app",
    },
    link: { href: "https://study-track.app", label: "Study-Track" },
    ogImage: { src: "/study-track/og-home.png", alt: "Study-Track link preview" },
    logo: {
      src: "/study-track/study-track-logo.png",
      alt: "Study-Track logo",
      width: 240,
      height: 240,
    },
    modal: {
      content: [
        {
          type: "paragraph",
          text: "I kept finishing busy days with no clear idea of what I had actually done. Most trackers wanted me to spend more time managing the tracker, which was not exactly helping, so I built Study-Track. It pulls in academic schedules, makes starting a study session quick, and turns the result into something I can actually read. There is a social side too, because studying next to friends works better for me than another motivational notification.",
        },
        {
          type: "image",
          src: "/study-track/home-page.png",
          alt: "Study-Track homepage",
          width: 2940,
          height: 1584,
          browser: {
            title: "Study-Track",
            url: "study-track.app",
          },
        },
        {
          type: "paragraph",
          text: "There is no team hiding behind it. I do the product, design, frontend, backend, customer support, marketing, and the decisions, and occasionally break all of it at once. It is live, past 20k users now, and I still change my mind about parts of it every week.",
        },
      ],
    },
  },
];
export const pastProjects: Project[] = [
  {
    id: "tagbridge",
    title: "Tagbridge",
    period: "December 2026",
    stack: ["C++", "Swift", "Win32 / COM"],
    summary: "Finder tags and folder colors in Windows Explorer, synced with a Mac through OneDrive.",
    description:
      "My Finder tags and folder colors did not exist on Windows, so I taught Explorer to show them and let OneDrive sync the rest.",
    links: [
      {
        href: "https://github.com/flodlol/Tagbridge",
        label: "GitHub",
      },
    ],
    repo: "flodlol/Tagbridge",
    logo: {
      src: "/tagbridge/tagbridge-logo.png",
      alt: "Tagbridge logo",
      width: 1024,
      height: 1024,
    },
    modal: {
      content: [
        {
          type: "paragraph",
          text: "I use a Mac and a Windows PC, with everything in OneDrive. On the Mac my files have colored tags and my folders have colors and symbols. On Windows none of that existed, so every time I switched computers my nicely organized files turned back into plain yellow folders.",
        },
        {
          type: "image",
          src: "/tagbridge/tag-dots.png",
          alt: "Finder-style colored tag dots next to file names in Windows File Explorer",
          width: 1100,
          height: 250,
        },
        {
          type: "paragraph",
          text: "Tagbridge adds Finder-style tags, tag dots and folder colors to Explorer, and keeps them in sync with the Mac through the OneDrive I already use. No server and no account: each device writes one small file, so OneDrive never has to merge anything. Explorer has no API for drawing dots next to file names, so I ended up hooking the function it uses to draw them, which is about as fun as it sounds.",
        },
      ],
    },
  },
  {
    id: "tallyho",
    title: "Tallyho",
    period: "November 2026 - December 2026",
    stack: ["Rust", "Tauri", "JavaScript"],
    summary: "A desktop app that shows usage, costs and reset times across your AI coding accounts.",
    description:
      "I had too many AI coding accounts and no idea which one still had room, so I built one place that keeps the tally.",
    links: [
      {
        href: "https://github.com/flodlol/Tallyho",
        label: "GitHub",
      },
    ],
    repo: "flodlol/Tallyho",
    logo: {
      src: "/tallyho/tallyho-logo.png",
      alt: "Tallyho logo",
      width: 512,
      height: 512,
    },
    modal: {
      content: [
        {
          type: "paragraph",
          text: "Between Claude Code, Codex, Gemini and Copilot, and a few accounts on some of them, I never knew where I stood. Each tool shows its own numbers somewhere different, for one account at a time, and none of them tell you when your limit comes back.",
        },
        {
          type: "image",
          src: "/tallyho/overview.png",
          alt: "Tallyho overview with token usage per day and upcoming limit resets",
          width: 2000,
          height: 1230,
        },
        {
          type: "paragraph",
          text: "Tallyho reads the logs that are already on my computer and turns them into one overview: tokens, costs, projects, and a countdown to every reset. It is a small Tauri app with a tray icon and widgets for Windows and macOS. Everything stays local, so no accounts, no uploads, and no tracking.",
        },
      ],
    },
  },
  {
    id: "cuelog",
    title: "Cuelog",
    period: "November 2026 - December 2026",
    stack: ["Python", "PySide6", "SQLite"],
    summary: "A Windows app that scrobbles every track of a DJ set to Last.fm.",
    description:
      "Most of what I listen to is DJ sets, and Last.fm saw none of it. Cuelog scrobbles every song in the mix instead.",
    links: [
      {
        href: "https://github.com/flodlol/Cuelog",
        label: "GitHub",
      },
    ],
    repo: "flodlol/Cuelog",
    logo: {
      src: "/cuelog/cuelog-logo.png",
      alt: "Cuelog logo",
      width: 512,
      height: 512,
    },
    modal: {
      content: [
        {
          type: "paragraph",
          text: "A lot of what I listen to is DJ sets on SoundCloud, and none of it showed up on Last.fm. Scrobblers log a two-hour mix as one track, if they log it at all, so my stats were missing the music I actually listen to most.",
        },
        {
          type: "image",
          src: "/cuelog/home.png",
          alt: "Cuelog home page with scrobbles per day, top artists and recent scrobbles",
          width: 2000,
          height: 1088,
        },
        {
          type: "paragraph",
          text: "Cuelog is a Windows app that knows the tracklist of a set, notices when it is playing, and scrobbles each song as it comes on. It also became a full Last.fm stats dashboard along the way, because once the data was there I obviously had to make charts out of it.",
        },
      ],
    },
  },
  {
    id: "hand-outs",
    title: "Hand-Outs",
    period: "February 2026 - November 2026",
    stack: ["Next.js", "TypeScript", "PDF.js"],
    summary: "Turns lecture slides into printable handouts with room for notes.",
    description:
      "I got annoyed with lecture slides being awful for handwritten notes, so I built a way to drop in a PDF and get something you can actually use.",
    links: [
      { href: "https://hand-outs.com", label: "Hand-Outs" },
      {
        href: "https://github.com/flodlol/PDF-Slides-to-Handouts-Converter",
        label: "GitHub",
      },
    ],
    repo: "flodlol/PDF-Slides-to-Handouts-Converter",
    ogImage: { src: "/hand-outs/og.png", alt: "Hand-Outs link preview" },
    logo: {
      src: "/hand-outs/hand-outs-logo.png",
      alt: "Hand-Outs logo",
      width: 1024,
      height: 1024,
    },
    modal: {
      content: [
        {
          type: "paragraph",
          text: "Professors upload huge slide decks. Printing them gives you tiny slides and nowhere to write, while annotating on top of the content turns everything into a mess. I got annoyed enough to build Hand-Outs: drop in a PDF, choose the layout and note space, then download something you can actually use during a lecture.",
        },
        {
          type: "paragraph",
          text: "It does one job and tries not to get in the way. I built it with Next.js, TypeScript, and PDF.js, and most of the interesting work is convincing PDFs from everywhere to behave the same way. Tiny problem, apparently annoying enough for a whole website.",
        },
      ],
    },
  },
  {
    id: "statics-nvm",
    title: "Statics NVM",
    period: "July 2026 - August 2026",
    stack: ["Next.js", "TypeScript", "KaTeX"],
    summary: "An interactive solver for N, V and M diagrams, with the worked steps underneath.",
    description:
      "I genuinely did not understand NVM diagrams, so I built the tool that explains them the way I needed to hear it.",
    link: {
      href: "https://sterkteleer.flodlol.dev",
      label: "Statics NVM",
    },
    modal: {
      content: [
        {
          type: "paragraph",
          text: "NVM diagrams never clicked for me. I could follow a worked example in class and then stare at a blank page the moment I had to do one myself, which is a great way to feel stupid for a full semester. So I did the thing I always do when I do not understand something: I tried to build it, because you cannot fake your way through writing the rules down.",
        },
        {
          type: "image",
          src: "/sterkteleer/home-page.png",
          alt: "Statics NVM editor with a frame, supports and loads on the canvas",
          width: 2560,
          height: 1440,
          browser: {
            title: "Statics NVM",
            url: "sterkteleer.flodlol.dev",
          },
        },
        {
          type: "paragraph",
          text: "You draw the structure on a grid, drop in supports and loads, and it solves live. The part I actually cared about is the worked solution underneath: reaction forces step by step, the split into regions, a free body diagram per region with the N(x), V(x) and M(x) functions, and then the diagrams themselves. Not just an answer, but the whole route to it, in the order my course teaches it.",
        },
        {
          type: "image",
          src: "/sterkteleer/home-page-2.png",
          alt: "Statics NVM worked solution with a free body diagram and the N, V and M functions for each region",
          width: 2560,
          height: 1440,
          browser: {
            title: "Statics NVM",
            url: "sterkteleer.flodlol.dev",
          },
        },
        {
          type: "paragraph",
          text: "Building the solver taught me more than any exercise session did, mostly because the tests kept telling me exactly which part I had misunderstood. It is in Dutch and English, exercises save to a link you can share, and it turned out that writing something down properly is the only way I ever really learn it.",
        },
      ],
    },
  },
  {
    id: "clowbie",
    title: "Clowbie",
    period: "August 2026",
    stack: [
      "Next.js",
      "Plain CSS",
      "Product handling",
      "Shipping flow",
      "Admin dashboard",
    ],
    summary: "A small web shop for my sister's 3D prints.",
    description:
      "A small site for my sister's 3D printing hobby, made so her prints have a proper little home online.",
    link: {
      href: "https://clowbie.com",
      label: "Clowbie",
    },
    logo: {
      src: "/clowbie/clowbie-logo.png",
      alt: "Clowbie logo",
      width: 1024,
      height: 1024,
    },
    showLogoOnCard: false,
    modal: {
      content: [
        {
          type: "paragraph",
          text: "Clowbie is a small website I made for my sister's 3D printing hobby. She had the fun part covered already: making prints, trying ideas, and turning plastic into little objects people actually want to look at. I wanted to give that work a clean place to live online instead of leaving it scattered in messages or photos.",
        },
        {
          type: "image",
          src: "/clowbie/home-page.png",
          alt: "Clowbie homepage",
          width: 2940,
          height: 1583,
          browser: {
            title: "Clowbie",
            url: "clowbie.com",
          },
        },

        {
          type: "paragraph",
          text: "Even though it looks simple, it is a fully working site behind the scenes. It handles products, shipping details, and an admin dashboard, so she can manage the hobby without needing a pile of manual work around it. It is still intentionally personal, but it has the practical bits a real shop-like site needs.",
        },
      ],
    },
  },
  {
    id: "tag-timeline",
    title: "Tag-Timeline",
    period: "December 2024 - February 2025",
    stack: ["React (Next.js)", "Firebase"],
    summary: "A timeline of TNT Tag's history: updates, guilds, creators and rivalries.",
    description:
      "I tried to put years of TNT Tag history in one place. The code was fun. Verifying years of lore was not.",
    links: [
      {
        href: "https://tagtimeline.com",
        label: "Tag-Timeline",
      },
      {
        href: "https://github.com/flodlol/Tag-History",
        label: "GitHub",
      },
    ],
    logo: {
      src: "/tag-timeline/tag-timeline-logo.png",
      alt: "Tag-Timeline logo",
      width: 240,
      height: 240,
    },
    showLogoOnCard: false,
    modal: {
      content: [
        {
          type: "paragraph",
          text: "TNT Tag is a Minecraft minigame where one player starts with the TNT and has to tag someone else before it explodes, so each round becomes a very fast game of chase and survival.",
        },
        {
          type: "paragraph",
          text: " A lot of its history lived in old videos, forgotten forum posts, and people's memories. I had stopped playing by then, but I was bored one winter break and thought organizing all of it sounded fun. I built a navigable timeline for updates, guilds, creators, rivalries, and the bits of community history that usually disappear.",
        },
        {
          type: "image",
          src: "/tag-timeline/home-page.png",
          alt: "Tag-Timeline homepage",
          width: 2940,
          height: 1583,
        },
        {
          type: "paragraph",
          text: "I finished roughly 90% of the code, and then the research became homework. Verifying every event was slower than building the site, and eventually I admitted that part was just not fun for me. I never finished filling the archive, but the project still taught me a lot about data structure, search, and designing around messy information.",
        },
      ],
    },
  },
];

export const smallerPythonProjects: Project[] = [
  {
    id: "reel-generator",
    title: "Reel-Generator",
    period: "August 2024",
    stack: "Python",
    summary: "A Python script that makes random social media reels from images, quotes and sounds.",
    description:
      "A Python script to get rich of social media (real).",
    link: {
      href: "https://github.com/flodlol/Reel-Generator",
      label: "GitHub",
    },
    logo: {
      src: "/reel-generator/reel-generator-logo.png",
      alt: "Reel-Generator logo",
      width: 1024,
      height: 1024,
    },
    showLogoOnCard: false,
    modal: {
      content: [
        {
          type: "paragraph",
          text: "My best mate Egon and I had this stupid idea of trying to get rich off social media. The idea was to contribute to the braindead content slop before the AI slop took over. We took a bunch of images, quotes, and sounds, put them in folders, and let the script do the rest. It would randomly pick a sound, an image, and a quote, then generate a reel with the right dimensions and duration.",
        },
        {
          type: "reelGallery",
          items: [
            {
              href: "https://www.instagram.com/reel/C-3qZcWt7Y3/",
              src: "/reel-generator/reel-1.jpg",
              alt: "Reel-Generator Instagram reel preview 1",
              width: 640,
              height: 640,
              likes: "23K",
              comments: "16",
              views: "465K",
            },
            {
              href: "https://www.instagram.com/reel/C-73yXmNCJE/",
              src: "/reel-generator/reel-2.jpg",
              alt: "Reel-Generator Instagram reel preview 2",
              width: 640,
              height: 640,
              likes: "237K",
              comments: "14",
              views: "2.3M",
            },
            {
              href: "https://www.instagram.com/reel/C_fhI-ntJgW/",
              src: "/reel-generator/reel-3.jpg",
              alt: "Reel-Generator Instagram reel preview 3",
              width: 640,
              height: 640,
              likes: "28.9K",
              comments: "91",
              views: "688K",
            },
          ],
        },
        {
          type: "paragraph",
          text: "It was a fun little project, but we never got rich.",
        },
      ],
    },
  },
  {
    id: "username-checker",
    title: "Username Availability Checker",
    period: "February 2026",
    stack: "Python 3.8+",
    summary: "A Python script that checks whether a username is still free across a lot of sites.",
    description:
      "Checks a username across the internet so I do not have to open ten tabs every time I name something.",
    link: {
      href: "https://github.com/flodlol/Username-Availability-Checker",
      label: "GitHub",
    },
    modal: {
      content: [
        {
          type: "paragraph",
          text: "I hated searching all sites to see if a username was taken, so I wrote this simple Python script to do it for me. It checks a username across the internet and prints a clear available, taken, unknown, or error result.",
        },
        {
          type: "image",
          src: "/username-checker/preview.png",
          alt: "Username Availability Checker terminal preview",
          width: 2258,
          height: 1276,
        },
        {
          type: "paragraph",
          text: "The checks run concurrently with `asyncio` and `httpx`, then print a clear available, taken, unknown, or error result. The internet is inconsistent, so platforms that rely heavily on JavaScript fall back to a manual link instead of pretending the answer is reliable. It is a quick first pass, not a perfect source of truth, because apparently platforms enjoy keeping small Python scripts humble.",
        },
      ],
    },
  },
];

export const allProjects: Project[] = [
  ...currentProjects,
  ...pastProjects,
  ...smallerPythonProjects,
];

export function findProject(id: string) {
  return allProjects.find((project) => project.id === id);
}
