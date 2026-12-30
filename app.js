"use strict";

const WORK_ROOT = "My-Work";

const WORK_FOLDERS = [
  { id: "INRD", label: "INRD", projects: ["uncover", "coyote"] },
  { id: "AVG", label: "AVG", projects: ["remorse"] },
];

const IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "webp", "gif", "svg"];

// "Uncover (Capstone)" -> "Uncover-Capstone"
const folderSlug = (label) =>
  label.replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");

// Details shown in the Image Viewer's side panel. Dimensions are read from
// the image itself when they are not given.
const imageMeta = (size, created, modified) => ({
  size,
  dimensions: "1920 x 1080",
  created,
  modified,
  colour: "RGB",
});

const PROJECTS = {
  uncover: {
    label: "Uncover (Capstone)",
    files: [
      {
        name: "Uncover.txt",
        page: {
          sections: [
            {
              label: "Project overview",
              title: "Uncover",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "*UNCOVER* is an interactive digital timeline that explores the underrepresented stories of Asian Aucklanders across multiple eras. Through a multichapter design, the project aims to create a curated, credible and engaging experience, highlighting the hardship, resilience and prosperity that shape the region’s identity in the 21st century.",
                  ],
                },
                {
                  type: "split",
                  image: {
                    src: "Final_image_1.png",
                    alt: "Screens from the Uncover interactive timeline",
                    ratio: "16 / 9",
                  },
                  side: {
                    label: "Tools used",
                    chips: [
                      "Figma",
                      "Photoshop",
                      "InDesign",
                      "Miro",
                      "After Effects",
                      "Premiere Pro",
                    ],
                  },
                },
                {
                  type: "text",
                  paragraphs: [
                    "This solo project works towards the third year Interaction Design capstone brief from Auckland University of Technology, alongside the additional Dear Auckland assignment. This introduced a collaboration between AUT, Auckland Football Club, Tātaki Auckland Unlimited and AKA (Also Known As).",
                  ],
                },
                {
                  type: "logos",
                  images: [
                    { src: "logo-aut.svg", alt: "AUT", height: 50 },
                    { src: "logo-afc.svg", alt: "Auckland Football Club", height: 66 },
                    { src: "logo-tataki.svg", alt: "Tātaki Auckland Unlimited", height: 76 },
                    { src: "logo-aka.svg", alt: "AKA (Also Known As)", height: 54 },
                  ],
                },
              ],
            },
            {
              label: "Design problem",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "The 2023 Census identified Auckland’s Asian population around 31.3%, the highest proportion of any region in New Zealand. Despite this, the documentation of the contributions of Asian to Auckland’s multicultural society remains limited, overlooked and is frequently skewed by false representation.",
                    "Consequently this leads to an under representation of Asian-Aucklanders in history, and deters second-generation immigrants from exploring the cultural heritage that shapes their identity.",
                  ],
                },
              ],
            },
            {
              label: "Key insights",
              blocks: [
                {
                  type: "columns",
                  ratio: "1.33fr 1fr",
                  left: [
                    {
                      type: "text",
                      paragraphs: [
                        "Insight 1: Hesitance to trust information due to increasingly present AI content in many digital platforms.",
                        "Insight 2: Existing designs do not provide an engaging experience, and frequently overlook the opinion of young adults.",
                        "Insight 3: Struggles to bridge the gap between their cultural and national identity as they are presented as separate histories with minimal connections.",
                      ],
                    },
                  ],
                  right: [
                    {
                      type: "text",
                      paragraphs: [
                        "Auckland needs to be experienced in an engaging manner, balancing historical credibility while remaining modern to cater to a young adult audience who currently struggle to interact with available designs.",
                      ],
                    },
                  ],
                  centerRight: true,
                },
              ],
            },
            {
              label: "Solution",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "*UNCOVER* is a curated, web-based narrative experience for young adult, second generation immigrants with an Asian background to learn about the historic importance of Asian-Aucklanders, with a focus on the connection to society today. It challenges New Zealand’s current representation of Asian contributions, while creating a design that engages an often underrepresented user group.",
                  ],
                },
                {
                  type: "image",
                  image: {
                    src: "Final_image_2.png",
                    alt: "The Uncover timeline with its introduction",
                    ratio: "16 / 9",
                  },
                },
              ],
            },
            {
              label: "Feature 01 - Micro interactions",
              blocks: [
                {
                  type: "text",
                  narrow: true,
                  paragraphs: [
                    "Curiosity, exploration and discovery are rewarded through meaningful micro interactions. Through these, additional perspectives, discrepancies, and historic quotes are uncovered, acknowledging how the narrative is shaped and perceived through alternative views.",
                  ],
                },
                { type: "video", src: "Interactions_video.mp4", ratio: "16 / 10" },
                {
                  type: "images",
                  layout: "row",
                  images: [
                    {
                      src: "Interaction_1_small_left.png",
                      alt: "A quote card before it is revealed",
                      ratio: "16 / 10",
                    },
                    {
                      src: "Interaction_1_small_right.png",
                      alt: "The same quote card once it is revealed",
                      ratio: "16 / 10",
                    },
                  ],
                },
              ],
            },
            {
              label: "Feature 02 - Dynamic timeline",
              blocks: [
                {
                  type: "text",
                  narrow: true,
                  paragraphs: [
                    "Curiosity, exploration and discovery are rewarded through meaningful micro interactions. Through these, additional perspectives, discrepancies, and historic quotes are uncovered, acknowledging how the narrative is shaped and perceived through alternative views.",
                  ],
                },
                { type: "video", src: "Timeline_video.mp4", ratio: "16 / 10" },
                {
                  type: "images",
                  layout: "stack",
                  images: [
                    { src: "Timeline_red.png", alt: "Timeline on a red background" },
                    { src: "Timeline_dark.png", alt: "Timeline on a dark background" },
                    { src: "Timeline_light.png", alt: "Timeline on a light background" },
                  ],
                },
              ],
            },
            {
              label: "Feature 03 - Personalised experience",
              blocks: [
                {
                  type: "columns",
                  ratio: "1fr 1.08fr",
                  left: [
                    {
                      type: "text",
                      paragraphs: [
                        "Discover stories catered to your cultural heritage through the onboarding sequence, with personal recommendations, and a registration-free design. (Currently represents East Asian cultures with additional expansion).",
                      ],
                    },
                  ],
                  right: [
                    {
                      type: "image",
                      image: {
                        src: "Final_image_4.png",
                        alt: "The Uncover chapter one title screen",
                        ratio: "16 / 9",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      },
      { name: "Final_image_1.png", meta: imageMeta("1 MB", "2 Nov 2026", "4 Nov 2026") },
      { name: "Final_image_2.png", meta: imageMeta("574 KB", "2 Nov 2026", "2 Nov 2026") },
      { name: "Final_image_3.png", meta: imageMeta("1.1 MB", "2 Nov 2026", "2 Nov 2026") },
      { name: "Final_image_4.png", meta: imageMeta("89 KB", "3 Nov 2026", "3 Nov 2026") },
      { name: "Design_system.png", meta: imageMeta("768 KB", "27 Oct 2026", "27 Oct 2026") },
    ],
  },
  coyote: {
    label: "How Coyote Stole Fire",
    files: [
      {
        name: "How_Coyote_Stole_Fire.txt",
        page: {
          sections: [
            {
              label: "Project overview",
              title: "How Coyote Stole Fire",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "*How Coyote Stole Fire* is a faithful digital retelling of the previously oral Native American folk tale. This adaptation is based on the Northwestern Shoshone tribe’s telling of the narrative, featuring minimal alterations to the traditional tale, while embracing modern design elements to engage an audience of unfamiliar, young adults.",
                  ],
                },
                {
                  type: "split",
                  video: { src: "HowCoyoteStoleFire_video.mp4", ratio: "16 / 9" },
                  side: {
                    label: "Tools used",
                    chips: ["Framer.io", "Photoshop", "Miro"],
                  },
                },
              ],
            },
            {
              label: "Design problem",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "Traditional tales are frequently lost to time, altered, or depicted incorrectly in the modern world. Limited actions are taken to document and preserve stories that explain a tradition’s way of life, beliefs and world view. As the world becomes increasingly digital, these narratives are left behind, creating a gap in cultural knowledge.",
                    "As a result, many young adults experience their culture with a lack of understanding to historically significant tales. When they seek to uncover these stories, they are frequently deterred due to the irrelevant design that feels targeted at a younger demographic, with the content remaining vague and generalised.",
                  ],
                },
              ],
            },
            {
              label: "Key insights",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "Insight 1: Cultural knowledge is key. It needs to remain authentic, and representative of an overlooked group.",
                    "Insight 2: Users are searching for “More than a website”. The experience needs to be actively engaging, while remaining concise and thorough.",
                    "Insight 3: Relevance of the design. Young adults called out many existing experiences, believing they are often catered to a younger or older audience. They often find themselves underrepresented, which deters their inclination to explore these tales.",
                  ],
                },
              ],
            },
            {
              label: "Solution",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "The final design of *How Coyote Stole Fire* developed into a gamified experience where users play as the coyote, and navigate the classic folktale through a mix of horizontal and vertical scrolling. Additionally, it features alternative endings influenced by user choices throughout the story, inspired by decision-driven games.",
                  ],
                },
                {
                  type: "image",
                  image: { src: "coyote_3.png", alt: "How Coyote Stole Fire: the story screen" },
                },
                {
                  type: "images",
                  layout: "row",
                  images: [
                    { src: "coyote_4.png", alt: "How Coyote Stole Fire: scrolling through the tale" },
                    { src: "coyote_1.png", alt: "How Coyote Stole Fire: playing as the coyote" },
                  ],
                },
              ],
            },
            {
              label: "Feature 01 - Branching narratives",
              blocks: [
                {
                  type: "text",
                  narrow: true,
                  paragraphs: [
                    "To create a meaningful, memorable experience, user choices are used to shape the narrative. This enables them to disrupt the tale, and shape their own journey, while also clearly defining the canon events.",
                  ],
                },
                {
                  type: "image",
                  image: { src: "coyote_2.png", alt: "A branching choice in the story" },
                },
              ],
            },
            {
              label: "Feature 02 - Rewarding discovery",
              blocks: [
                {
                  type: "text",
                  narrow: true,
                  paragraphs: [
                    "Through the use of collectibles, users are rewarded with additional backstory that provide further education about the values and lives of Native American tribes. This encourages users to experience the narrative at a slower pace, and reflect.",
                  ],
                },
                { type: "video", src: "coyote_reward.mp4", ratio: "16 / 9" },
              ],
            },
            {
              label: "Feature 03 - Visual direction",
              blocks: [
                {
                  type: "columns",
                  ratio: "1fr 1.08fr",
                  left: [
                    {
                      type: "text",
                      paragraphs: [
                        "The simplified visuals contrast existing modern adaptations of this tale, where there is often a focus on the characters, rather than the story. How Coyote Stole Fire aims to challenge perceptions of native tales, highlighting the relevance in the 21st century.",
                      ],
                    },
                  ],
                  right: [
                    {
                      type: "image",
                      image: {
                        src: "coyote_visuals.png",
                        alt: "The simplified visual direction",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      },
      { name: "coyote_1.png", meta: imageMeta("788 KB", "Nov 2025", "Nov 2025") },
      { name: "coyote_2.png", meta: imageMeta("900 KB", "Nov 2025", "Nov 2025") },
      { name: "coyote_3.png", meta: imageMeta("540 KB", "Nov 2025", "Nov 2025") },
      { name: "coyote_4.png", meta: imageMeta("628 KB", "Nov 2025", "Nov 2025") },
      { name: "coyote_5.png", meta: imageMeta("124 KB", "Nov 2025", "Nov 2025") },
      { name: "coyote_6.png", meta: imageMeta("540 KB", "Nov 2025", "Nov 2025") },
      { name: "coyote_visuals.png", meta: imageMeta("380 KB", "Nov 2025", "Nov 2025") },
    ],
  },
  remorse: {
    label: "Remorse",
    files: [
      {
        name: "Remorse.txt",
        page: {
          sections: [
            {
              label: "Project overview",
              title: "Remorse",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "*REMORSE* is an PSX styled, animated short film following an unnamed protagonist’s journey of guilt and eventual peace. He navigates through an heavily obscured version of his home town, with inescapable reminders of his past reminding him of his return.",
                  ],
                },
                {
                  type: "split",
                  image: {
                    src: "remorse_main.png",
                    alt: "The protagonist in the fog-covered town",
                    ratio: "16 / 9",
                  },
                  side: {
                    label: "Tools used",
                    chips: [
                      "Blender",
                      "Maya",
                      "Photoshop",
                      "Houdini",
                      "After Effects",
                      "NukeX",
                    ],
                  },
                },
                {
                  type: "text",
                  dim: true,
                  paragraphs: [
                    "Note: Documentation covers the pre-production stage of this project. This represents only about half of the final product, as such content is not final.",
                  ],
                },
              ],
            },
            {
              label: "Themes + intent",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "The underlying themes within the story mainly surround trauma, the unconscious mind, and internal conflict. These are represented through the application of a psychoanalytic lens, where the protagonist’s thoughts are explored through visual metaphors such as the low visibility of fog.",
                    "To guide the design process, a focus question was developed “How can the use of fog simulation symbolise paranoia, remorse, and a character’s deteriorating mental state?",
                  ],
                },
              ],
            },
            {
              label: "Visual direction + setting",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "To further contribute to the underlying themes, and develop an sense of eeriness, I chose to pair the narrative with PSX styled visuals, specifically those similar to the PlayStation 1 and 2 eras of games. I knew this would provide me with sufficient challenge, as previous projects often required assets that were realistic, and mid-high poly. For the setting, I wanted to build upon the uncanny visuals, while directly contrasting their core ideas. I chose to base the location on the small town of La Conner, WA, USA.",
                    "To create both the visual style, alongside a believable environment, I chose to create multiple mood boards as a reference point for the early stages of asset development, and plot refinement.",
                  ],
                },
                {
                  type: "images",
                  layout: "row",
                  columns: "5fr 7fr",
                  images: [
                    { src: "remorse_moodboard1.png", alt: "Mood board of foggy PSX-style towns" },
                    { src: "remorse_moodboard2.png", alt: "Mood board of PSX-era character models" },
                    { src: "remorse_ref1.png", alt: "Reference photos of La Conner and generic suburbs" },
                    { src: "remorse_ref2.png", alt: "Reference photos of fog over streets" },
                  ],
                },
              ],
            },
            {
              label: "Development - Environment creation",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "Utilising references images I created my own fictional adaptation of La Conner in Maya and Blender. Through development I refined my assets, first starting with simple blockouts to test environmental layout, timing and atmosphere. The goal was to subvert the audiences expectations, through indirect visual cues, such as the seemingly abandoned town.",
                  ],
                },
                {
                  type: "images",
                  layout: "column",
                  images: [
                    { src: "remorse_blockout.png", alt: "Blockouts of the town in Maya" },
                    { src: "remorse_layout.png", alt: "The town layout in Blender" },
                  ],
                },
              ],
            },
            {
              label: "Development - VFX simulation",
              blocks: [
                {
                  type: "text",
                  narrow: true,
                  paragraphs: [
                    "Fog simulation was my primary VFX element, as much of my project focused on showcasing my additional animation work. As a result, the final outcome was went through an iterative design process, with feedback from the lecturers and cohort. Through these stages of development, multiple tools and different software were utilised, tested, compared and evaluated against my focus question.",
                  ],
                },
                { type: "video", src: "remorse_sim_test.mp4", ratio: "16 / 10" },
              ],
            },
            {
              label: "Solution",
              blocks: [
                {
                  type: "text",
                  paragraphs: [
                    "*REMORSE* explores the endless cycle of trauma, isolation, regret and conflict in the unconscious mind. These themes are represented through an unnamed protagonist as he takes a journey through a dream-like version of his home town. The dense fog simulates represents his fear of the nearing end, as he begins a journey of acceptance and reconciliation.",
                  ],
                },
                { type: "video", src: "remorse_animatic.mp4", ratio: "16 / 10" },
              ],
            },
          ],
        },
      },
      // The images shown in the folder and the Image Viewer, in order.
      { name: "remorse_main.png", meta: imageMeta("3.3 MB", "June 2026", "June 2026") },
      { name: "remorse_moodboard1.png", meta: imageMeta("608 KB", "June 2026", "June 2026") },
      { name: "remorse_moodboard2.png", meta: imageMeta("448 KB", "June 2026", "June 2026") },
      { name: "remorse_ref1.png", meta: imageMeta("600 KB", "June 2026", "June 2026") },
      { name: "remorse_ref2.png", meta: imageMeta("400 KB", "June 2026", "June 2026") },
      { name: "remorse_blockout.png", meta: imageMeta("244 KB", "June 2026", "June 2026") },
      { name: "remorse_layout.png", meta: imageMeta("1.9 MB", "June 2026", "June 2026") },
    ],
  },
};

// Desktop icons: [artwork, label, destination]
const DESKTOP_ICONS = [
  ["folder", "Portfolio", "work"],
  ["txt", "Intro.txt", "intro"],
];

// Icon files (in the icons folder) and their size on screen, in pixels.
const DESKTOP_ART = {
  folder: { src: "icons/desktop_folder.png", width: 78, height: 64 },
  txt: { src: "icons/desktop_txt.png", width: 47, height: 61 },
};

// Dock items: [destination, tooltip, icon]. Icons are in the icons folder
// (dock_<name>.png). A null destination is a placeholder with no action yet.
const DOCK_ITEMS = [
  ["work", "Portfolio", "folder"],
  ["notepad", "Notepad", "notepad"],
  ["settings", "Settings", "settings"],
  ["reminders", "Reminders", "reminders"],
  ["photos", "Photos", "photos"],
];

/* ==========================================================
   Helpers
   ========================================================== */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector, root = document) => [
  ...root.querySelectorAll(selector),
];
const isMobile = () => window.innerWidth <= 700;

const icon = (name) =>
  `<svg class="ic" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

/* ==========================================================
   12-column grid: margin 50, gutter 20 (see :root tokens)
   ========================================================== */
const COLS = 12;

function gridMetrics() {
  const style = getComputedStyle(document.documentElement);
  const margin = parseFloat(style.getPropertyValue("--margin"));
  const gutter = parseFloat(style.getPropertyValue("--gutter"));
  const col = (window.innerWidth - 2 * margin - (COLS - 1) * gutter) / COLS;
  return { margin, gutter, col, step: col + gutter };
}

const gridLines = $("#gridlines");
gridLines.innerHTML = "<i></i>".repeat(COLS);

// Press G to show or hide the 12-column overlay.
function toggleGrid() {
  gridLines.classList.toggle("on");
}

/* ==========================================================
   Window manager
   ========================================================== */
const windows = {};
let topZ = 100;
let cascade = 0;

// `span` is the width in grid columns. Windows open on a column edge,
// from column 2, so the desktop icons in column 1 stay visible.
function openWindow(id, title, html, span, height, options = {}) {
  if (windows[id]) {
    focusWindow(windows[id]);
    return windows[id];
  }

  const { margin, gutter, col, step } = gridMetrics();
  const maxWidth = window.innerWidth - 2 * margin;
  const width = Math.min(
    maxWidth,
    Math.max(span * col + (span - 1) * gutter, Math.min(300, maxWidth)),
  );
  const startCol =
    options.startCol ?? Math.min(2 + (cascade % 3), COLS - span);
  const left = Math.min(
    margin + (startCol - 1) * step,
    window.innerWidth - margin - width,
  );
  const top = options.top ?? 40 + (cascade % 6) * 28;
  if (options.top === undefined) cascade += 1;

  const win = document.createElement("div");
  win.className = ["win", options.untitled && "untitled", options.className]
    .filter(Boolean)
    .join(" ");
  win.setAttribute("aria-label", title);
  win.style.cssText = `width:${width}px;height:${Math.min(height, window.innerHeight - 120)}px;left:${Math.max(margin, left)}px;top:${top}px`;
  win.innerHTML = `
    <div class="tb">
      ${options.titlebar ?? `<div class="tt">${title}</div>`}
      <div class="ctl">
        <button class="minimise" aria-label="Minimise"><svg viewBox="0 0 12 12"><path d="M1 6h10" /></svg></button>
        <button class="zoom" aria-label="Maximise"><svg viewBox="0 0 12 12"><rect x="1.5" y="1.5" width="9" height="9" /></svg></button>
        <button class="close" aria-label="Close"><svg viewBox="0 0 12 12"><path d="M1 1l10 10M11 1L1 11" /></svg></button>
      </div>
    </div>
    <div class="body">${html}</div>`;

  $("#desk").appendChild(win);
  windows[id] = win;

  win.addEventListener("pointerdown", () => focusWindow(win));

  win.querySelector(".close").addEventListener("click", () => {
    win.remove();
    delete windows[id];
    updateDockState();
  });

  win.querySelector(".minimise").addEventListener("click", () => {
    win.style.display = "none";
  });

  win.querySelector(".zoom").addEventListener("click", () => {
    if (win.dataset.restore) {
      win.style.cssText = win.dataset.restore;
      delete win.dataset.restore;
    } else {
      win.dataset.restore = win.style.cssText;
      win.style.cssText +=
        ";left:var(--margin);top:6px;width:calc(100% - 2 * var(--margin));height:calc(100% - 100px)";
    }
  });

  makeDraggable(win);
  focusWindow(win);
  updateDockState();
  return win;
}

// Dragging snaps the window's left edge to the nearest grid column.
function makeDraggable(win) {
  const bar = win.querySelector(".tb");

  bar.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, .ctl") || isMobile()) return;

    const dx = event.clientX - win.offsetLeft;
    const dy = event.clientY - win.offsetTop;
    bar.setPointerCapture(event.pointerId);

    const move = (e) => {
      win.style.left = `${e.clientX - dx}px`;
      win.style.top = `${Math.max(0, e.clientY - dy)}px`;
    };

    const drop = () => {
      bar.removeEventListener("pointermove", move);
      const { margin, step } = gridMetrics();
      const snapped =
        margin + Math.round((win.offsetLeft - margin) / step) * step;
      const maxLeft = window.innerWidth - margin - win.offsetWidth;
      win.style.left = `${Math.max(margin, Math.min(snapped, maxLeft))}px`;
    };

    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", drop, { once: true });
  });
}

function focusWindow(win) {
  win.style.display = "flex";
  $$(".win").forEach((w) => w.classList.add("back"));
  win.classList.remove("back");
  win.style.zIndex = ++topZ;
}

/* ==========================================================
   Window contents
   ========================================================== */

// Intro.txt uses the same page layout as the project documents.
const INTRO_PAGE = {
  sections: [
    {
      label: "Introduction",
      title: "Hello, I’m Tristan",
      asTyped: true,
      blocks: [
        {
          type: "text",
          paragraphs: [
            "I’m a recent graduate student with a background in interaction design and visual effects. I enjoy creating digital designs that move beyond a meaningful experience, and frequently consider how I could challenge design norms.",
          ],
        },
        // [destination, label]; destinations are keys of DESTINATIONS.
        {
          type: "links",
          links: [
            ["work", "Open Portfolio"],
            ["ui", "INRD"],
            ["vfx", "AVG"],
          ],
        },
      ],
    },
  ],
};

function showIntro() {
  const { top, height } = landingFrame();
  const win = openWindow(
    "intro",
    "Intro.txt",
    `<div class="pg-scroll"><article class="pg">${pageHTML(null, INTRO_PAGE)}</article></div>`,
    8,
    height,
    { startCol: 3, top, className: "viewer" },
  );

  if (win.dataset.wired) return;
  win.dataset.wired = "true";
  showMissingImages(win);

  win.addEventListener("click", (event) => {
    const link = event.target.closest("[data-go]");
    if (link) go(link.dataset.go);
  });
}

// Position shared by the Intro and project pages. #desk starts below the
// menu bar, and a gap is kept above the dock.
const MENUBAR_HEIGHT = 36;

function landingFrame() {
  const top = Math.round(window.innerHeight * 0.12) - MENUBAR_HEIGHT;
  return {
    top,
    height: Math.max(320, window.innerHeight - (top + MENUBAR_HEIGHT) - 126),
  };
}

/* ----------------------------------------------------------
   Files and paths
   ---------------------------------------------------------- */
const fileExt = (name) => name.split(".").pop().toLowerCase();
const isImage = (file) => IMAGE_EXTENSIONS.includes(fileExt(file.name));
const isPage = (file) => fileExt(file.name) === "txt";

function projectDir(id) {
  const folder = WORK_FOLDERS.find((f) => f.projects.includes(id));
  return `${WORK_ROOT}/${folderSlug(folder.label)}/${folderSlug(PROJECTS[id].label)}`;
}

const imageURL = (id, name) => `${projectDir(id)}/images/${name}`;
const projectImages = (id) => PROJECTS[id].files.filter(isImage);

// Long file names wrap at sensible points, as in the design:
// "Final_image / _1.png" and "Design_system / .png".
function fileLabel(name) {
  if (name.length <= 12) return name;
  const dot = name.lastIndexOf(".");
  if (name.length > 17) {
    return `${name.slice(0, dot).replace(/_/g, "_<wbr>")}<wbr>${name.slice(dot)}`;
  }
  const tail = name.search(/_\d+\.[^.]+$/);
  const at = tail > 0 ? tail : dot;
  return `${name.slice(0, at)}<wbr>${name.slice(at)}`;
}

// A missing image becomes a labelled placeholder showing the path to add.
function showMissingImages(win) {
  win.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (!["IMG", "VIDEO"].includes(img.tagName) || !img.dataset.path) return;
      const missing = document.createElement("div");
      missing.className = `pg-missing ${img.className}`;
      missing.style.aspectRatio = img.style.aspectRatio;
      missing.textContent = img.dataset.path;
      img.replaceWith(missing);
    },
    true,
  );
}

/* ----------------------------------------------------------
   Notepad: a mock text editor. Nothing is saved.
   ---------------------------------------------------------- */
function showNotepad() {
  const { top, height } = landingFrame();
  const win = openWindow(
    "notepad",
    "Notepad",
    `<div class="np-pane">
       <textarea class="np-text" aria-label="Notepad" spellcheck="false" autocomplete="off" autocapitalize="off"></textarea>
     </div>`,
    10,
    height,
    { startCol: 2, top, titlebar: `<div class="tt">Notepad</div>` },
  );

  win.querySelector(".np-text").focus({ preventScroll: true });
}

/* ----------------------------------------------------------
   Explorer: the Portfolio window, styled like a file explorer.
   A location is a list of steps from the Desktop:
     []                           the Desktop
     ["work"]                     My Work
     ["work", "INRD"]             a folder
     ["work", "INRD", "uncover"]  a project, which lists its files
   ---------------------------------------------------------- */
const explorer = { path: [], history: [[]], index: 0, view: "grid" };

const toPath = (text) => (text ? text.split("/") : []);
const samePath = (a, b) =>
  a.length === b.length && a.every((step, i) => step === b[i]);

// Sidebar. Pinned items are placeholders for now.
const PINNED = [
  ["Recent", "clock"],
  ["Shared", "share"],
];
const FAVOURITES = [
  ["Desktop", "desktop", []],
  ["My Work", "folder-open", ["work"]],
  ...WORK_FOLDERS.map((f) => [f.label, "file", ["work", f.id]]),
];

function stepLabel(step) {
  if (step === "work") return "My Work";
  const folder = WORK_FOLDERS.find((f) => f.id === step);
  return folder ? folder.label : PROJECTS[step].label;
}

const kindOf = (file) =>
  isImage(file) ? `${fileExt(file.name).toUpperCase()} Image` : "Text Document";

// What a location contains. `open` says what happens when you open it.
function explorerItems(path) {
  const [place, folderId, projectId] = path;

  if (!place) {
    return [
      { open: "dir:work", label: "My Work", art: "folder", kind: "Folder" },
      { open: "act:intro", label: "Intro.txt", art: "doc", kind: "Text Document" },
    ];
  }
  if (!folderId) {
    return WORK_FOLDERS.map((f) => ({
      open: `dir:work/${f.id}`,
      label: f.label,
      art: "folder",
      kind: "Folder",
    }));
  }
  if (!projectId) {
    const folder = WORK_FOLDERS.find((f) => f.id === folderId);
    return folder.projects.map((id) => ({
      open: `dir:work/${folderId}/${id}`,
      label: PROJECTS[id].label,
      art: "folder",
      kind: "Folder",
    }));
  }
  return PROJECTS[projectId].files.map((file) => ({
    open: `file:${projectId}:${file.name}`,
    label: fileLabel(file.name),
    art: isImage(file) ? "image" : "doc",
    src: isImage(file) ? imageURL(projectId, file.name) : null,
    kind: kindOf(file),
  }));
}

const FOLDER_ICON =
  '<svg class="fi" aria-hidden="true"><use href="#fill-folder"></use></svg>';
const DOC_ICON =
  '<svg class="fi doc" aria-hidden="true"><use href="#fill-doc"></use></svg>';

function itemArt(item) {
  if (item.art === "folder") return FOLDER_ICON;
  if (item.art === "image") {
    return `<img class="ex-thumb" src="${item.src}" alt="" loading="lazy" decoding="async" />`;
  }
  return DOC_ICON;
}

function explorerPane(path) {
  const items = explorerItems(path);
  if (!items.length) return '<p class="ex-empty">This folder is empty.</p>';

  if (explorer.view === "list") {
    return `<div class="ex-list">${items
      .map(
        (item) =>
          `<div class="ex-row" data-open="${item.open}" role="button" tabindex="0"><span class="ex-ico">${itemArt(item)}</span><span class="ex-name">${item.label}</span><span class="ex-kind">${item.kind}</span></div>`,
      )
      .join("")}</div>`;
  }
  return `<div class="ex-grid">${items
    .map(
      (item) =>
        `<div class="ex-item" data-open="${item.open}" role="button" tabindex="0"><span class="ex-icon">${itemArt(item)}</span><span class="ex-label">${item.label}</span></div>`,
    )
    .join("")}</div>`;
}

function explorerToolbar() {
  return `
    <div class="ex-bar">
      <div class="ex-pill ex-nav">
        <button class="ex-btn" data-ex="back" aria-label="Back">${icon("chev-left")}</button>
        <span class="ex-sep"></span>
        <button class="ex-btn" data-ex="forward" aria-label="Forward">${icon("chev-right")}</button>
      </div>
      <nav class="ex-pill ex-address" aria-label="Location"></nav>
      <div class="ex-pill ex-view">
        <button class="ex-btn" data-view="grid" aria-label="Icon view">${icon("grid")}</button>
        <button class="ex-btn" data-view="list" aria-label="List view">${icon("list")}</button>
      </div>
    </div>`;
}

function explorerSidebar() {
  const item = (attrs, label, glyph) =>
    `<div class="ex-nav-item" ${attrs} role="button" tabindex="0">${icon(glyph)}<span>${label}</span></div>`;

  return `
    <aside class="ex-side">
      <h6>Pinned</h6>
      ${PINNED.map(([label, glyph]) => item('aria-disabled="true"', label, glyph)).join("")}
      <h6>Favourites</h6>
      ${FAVOURITES.map(([label, glyph, path]) => item(`data-path="${path.join("/")}"`, label, glyph)).join("")}
    </aside>
    <div class="ex-main"></div>`;
}

function renderExplorer(win) {
  const { path, view, index, history } = explorer;

  // Address bar: the desktop icon, then one crumb per step. The last is the
  // current folder.
  const crumbs = path
    .map((step, i) => {
      const here = i === path.length - 1;
      const target = path.slice(0, i + 1).join("/");
      return `${icon("chev-right")}${
        here
          ? `<span class="ex-here" aria-current="page">${stepLabel(step)}</span>`
          : `<button class="ex-crumb" data-path="${target}">${stepLabel(step)}</button>`
      }`;
    })
    .join("");
  win.querySelector(".ex-address").innerHTML =
    `<button class="ex-crumb ex-root" data-path="" aria-label="Desktop">${icon("desktop")}</button>${crumbs}`;

  win.querySelector('[data-ex="back"]').disabled = index === 0;
  win.querySelector('[data-ex="forward"]').disabled = index === history.length - 1;
  $$("[data-view]", win).forEach((button) =>
    button.setAttribute("aria-pressed", String(button.dataset.view === view)),
  );

  // Sidebar: highlight the deepest favourite that contains this location.
  const current = FAVOURITES.filter(
    ([, , fav]) => fav.every((step, i) => path[i] === step),
  ).sort((a, b) => b[2].length - a[2].length)[0];
  $$(".ex-nav-item[data-path]", win).forEach((el) =>
    el.classList.toggle("on", samePath(toPath(el.dataset.path), current[2])),
  );

  const main = win.querySelector(".ex-main");
  main.classList.toggle("list", view === "list");
  main.innerHTML = explorerPane(path);
  main.scrollTop = 0;
}

function explorerGo(path) {
  if (samePath(path, explorer.path)) return;
  explorer.history = explorer.history.slice(0, explorer.index + 1).concat([path]);
  explorer.index = explorer.history.length - 1;
  explorer.path = path;
}

function explorerStep(direction) {
  const next = explorer.index + direction;
  if (next < 0 || next >= explorer.history.length) return false;
  explorer.index = next;
  explorer.path = explorer.history[next];
  return true;
}

function openExplorerItem(win, open) {
  const [kind, a, b] = open.split(":");
  if (kind === "dir") {
    explorerGo(toPath(a));
    renderExplorer(win);
  } else if (kind === "act") {
    go(a);
  } else if (isPage({ name: b })) {
    showPage(a, b);
  } else {
    showViewer(a, b);
  }
}

function showExplorer(path = explorer.path) {
  const { top, height } = landingFrame();
  const win = openWindow(
    "explorer",
    "Portfolio",
    explorerSidebar(),
    10,
    height,
    { startCol: 2, top, className: "explorer", titlebar: explorerToolbar() },
  );

  if (!win.dataset.wired) {
    win.dataset.wired = "true";

    // A thumbnail that is not on disk yet becomes an empty dashed box.
    win.addEventListener(
      "error",
      (event) => {
        if (!event.target.matches?.(".ex-thumb")) return;
        const missing = document.createElement("span");
        missing.className = "ex-thumb ex-thumb-missing";
        event.target.replaceWith(missing);
      },
      true,
    );

    win.addEventListener("click", (event) => {
      const control = event.target.closest("[data-ex]");
      const view = event.target.closest("[data-view]");
      const place = event.target.closest("[data-path]");
      const open = event.target.closest("[data-open]");

      if (control) {
        if (explorerStep(control.dataset.ex === "back" ? -1 : 1)) renderExplorer(win);
      } else if (view) {
        explorer.view = view.dataset.view;
        renderExplorer(win);
      } else if (place) {
        explorerGo(toPath(place.dataset.path));
        renderExplorer(win);
      } else if (open) {
        openExplorerItem(win, open.dataset.open);
      }
    });
  }

  explorerGo(path);
  renderExplorer(win);
}

// Videos on a page play (muted, looping) only while they are on screen, and
// not at all when the visitor prefers reduced motion. Controls stay visible.
function autoplayVisible(win) {
  const videos = $$("video[data-autoplay]", win);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!videos.length || reduced || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.play().catch(() => {});
        else entry.target.pause();
      }),
    { root: win.querySelector(".pg-scroll"), threshold: 0.25 },
  );
  videos.forEach((video) => observer.observe(video));
}

/* ----------------------------------------------------------
   Project pages (the .txt files). Spacing comes from the --sp-* tokens.
   ---------------------------------------------------------- */
const inline = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");

function pageImage(projectId, image, className = "pg-img") {
  const path = imageURL(projectId, image.src);
  const style = [
    image.ratio && `aspect-ratio:${image.ratio}`,
    image.height && `height:${image.height}px`,
  ].filter(Boolean);
  const styleAttr = style.length ? ` style="${style.join(";")}"` : "";
  return `<img class="${className}" src="${path}" data-path="${path}" alt="${image.alt || ""}" loading="lazy" decoding="async"${styleAttr} />`;
}

function pageVideo(projectId, src, ratio = "16 / 10") {
  const path = imageURL(projectId, src);
  return `<video class="pg-video" src="${path}" data-path="${path}" data-autoplay muted loop playsinline controls preload="metadata" style="aspect-ratio:${ratio}"></video>`;
}

const BLOCKS = {
  text: (projectId, block) =>
    `<div class="pg-text${block.narrow ? " narrow" : ""}${block.dim ? " dim" : ""}">${block.paragraphs.map((p) => `<p>${inline(p)}</p>`).join("")}</div>`,

  image: (projectId, block) => pageImage(projectId, block.image),

  // Plays silently and loops while it is on screen (see autoplayVisible).
  video: (projectId, block) => pageVideo(projectId, block.src, block.ratio),

  // layout "row": images side by side. layout "stack": one under another.
  images: (projectId, block) =>
    `<div class="pg-images ${block.layout}" style="--n:${block.images.length}${block.columns ? `;--grid:${block.columns.split(" ").map((c) => `minmax(0,${c})`).join(" ")}` : ""}">${block.images.map((i) => pageImage(projectId, i)).join("")}</div>`,

  // Media (an image, or a video) beside a side panel with a divider.
  split: (projectId, block) => `
    <div class="pg-split">
      <div>${block.video ? pageVideo(projectId, block.video.src, block.video.ratio) : pageImage(projectId, block.image)}</div>
      <div class="pg-side">
        <span class="pg-label">&gt; ${block.side.label}</span>
        <ul class="pg-chips">${block.side.chips.map((c) => `<li>${c}</li>`).join("")}</ul>
      </div>
    </div>`,

  // Two columns with a vertical divider. `ratio` sets their relative widths.
  columns: (projectId, block) => {
    const [a, b] = block.ratio.split(" ");
    const render = (blocks) =>
      blocks.map((child) => BLOCKS[child.type](projectId, child)).join("");
    return `
      <div class="pg-cols" style="--cols:minmax(0,${a}) 1px minmax(0,${b})">
        <div class="pg-col">${render(block.left)}</div>
        <span class="pg-vrule"></span>
        <div class="pg-col${block.centerRight ? " center" : ""}">${render(block.right)}</div>
      </div>`;
  },

  // Links that open other windows (see DESTINATIONS).
  links: (projectId, block) =>
    `<ul class="pg-links">${block.links.map(([key, label]) => `<li><span class="pg-link" data-go="${key}" role="button" tabindex="0">&gt; ${label}</span></li>`).join("")}</ul>`,

  logos: (projectId, block) =>
    `<div class="pg-logos">${block.images.map((i) => pageImage(projectId, i, "pg-logo")).join("")}</div>`,
};

function pageHTML(projectId, page) {
  return page.sections
    .map(
      (section) => `
        <section class="pg-section">
          <span class="pg-label">&gt; ${section.label}</span>
          ${section.title ? `<h1 class="pg-title${section.asTyped ? " as-typed" : ""}">${section.title}</h1>` : ""}
          ${section.blocks.map((block) => BLOCKS[block.type](projectId, block)).join("")}
        </section>`,
    )
    .join('<hr class="pg-rule" />');
}

function showPage(projectId, fileName) {
  const file = PROJECTS[projectId].files.find((f) => f.name === fileName);
  const { top, height } = landingFrame();
  const win = openWindow(
    `p-${projectId}`,
    "Document Viewer",
    `<div class="pg-scroll"><article class="pg">${pageHTML(projectId, file.page)}</article></div>`,
    8,
    height,
    { startCol: 3, top, className: "viewer" },
  );

  if (win.dataset.wired) return;
  win.dataset.wired = "true";
  showMissingImages(win);
  autoplayVisible(win);
}

/* ----------------------------------------------------------
   Image Viewer: opens from an image file or from Photos. Previous and Next
   cycle through the set it was opened with (one project, or all of them) and
   wrap around (the last goes back to the first).
   ---------------------------------------------------------- */
// Collect all images from all projects for Photos and the Image Viewer
const ALL_PROJECT_IMAGES = Object.keys(PROJECTS).flatMap((projectId) =>
  projectImages(projectId).map((file) => ({
    projectId,
    file,
    path: imageURL(projectId, file.name),
  })),
);

// `items` are entries shaped like those in ALL_PROJECT_IMAGES.
const viewer = { items: [], index: 0 };

const triangle = (direction) =>
  `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${direction < 0 ? "M10 1v10L2 6z" : "M2 1v10l8-5z"}" /></svg>`;

function viewerHTML() {
  return `
    <div class="iv">
      <div class="iv-main">
        <div class="iv-stage"></div>
        <aside class="iv-info">
          <div class="iv-name"></div>
          <dl class="iv-meta"></dl>
        </aside>
      </div>
      <footer class="iv-nav">
        <button class="iv-step" data-step="-1">${triangle(-1)}Previous</button>
        <button class="iv-step" data-step="1">Next${triangle(1)}</button>
      </footer>
    </div>`;
}

function renderViewer(win) {
  const { file, path: url } = viewer.items[viewer.index];
  const meta = file.meta || {};
  const dash = "—";

  win.querySelector(".iv-stage").innerHTML =
    `<img class="iv-img" src="${url}" data-path="${url}" alt="${file.name}" decoding="async" />`;
  win.querySelector(".iv-name").textContent = file.name;

  const rows = [
    ["File Type:", `${fileExt(file.name).toUpperCase()} Image`],
    ["Size:", meta.size ?? dash],
    [
      "Dimensions:",
      meta.dimensions ?? `<span class="iv-dim" data-auto>${dash}</span>`,
    ],
    ["Created:", meta.created ?? dash],
    ["Modified:", meta.modified ?? dash],
    ["Colour Space:", meta.colour ?? dash],
  ];
  win.querySelector(".iv-meta").innerHTML = rows
    .map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`)
    .join("");
}

function stepViewer(step) {
  const win = windows.viewer;
  if (!win) return;
  const count = viewer.items.length;
  viewer.index = (viewer.index + step + count) % count;
  renderViewer(win);
}

// Open one project's images, starting at `fileName`.
function showViewer(projectId, fileName) {
  openViewer(
    ALL_PROJECT_IMAGES.filter((item) => item.projectId === projectId),
    imageURL(projectId, fileName),
  );
}

// Paths are used to find the start image, as file names can repeat
// between projects.
function openViewer(items, path) {
  viewer.items = items;
  viewer.index = Math.max(
    0,
    items.findIndex((item) => item.path === path),
  );

  const { top, height: frameHeight } = landingFrame();
  const { col, gutter } = gridMetrics();
  const height = Math.min(
    frameHeight,
    Math.round((10 * col + 9 * gutter) / 1.69),
  );
  const win = openWindow("viewer", "Image Viewer", viewerHTML(), 10, height, {
    startCol: 2,
    top,
    className: "viewer",
  });

  if (!win.dataset.wired) {
    win.dataset.wired = "true";
    showMissingImages(win);

    // Read the dimensions from the image when they are not given.
    win.addEventListener(
      "load",
      (event) => {
        const dim = win.querySelector(".iv-dim");
        if (dim && event.target.matches?.(".iv-img")) {
          dim.textContent = `${event.target.naturalWidth} x ${event.target.naturalHeight}`;
        }
      },
      true,
    );

    win.addEventListener("click", (event) => {
      const button = event.target.closest("[data-step]");
      if (button) stepViewer(Number(button.dataset.step));
    });
  }

  renderViewer(win);
}

function showSettings() {
  openWindow(
    "settings",
    "Settings",
    `<div class="settings">
       <h2>Settings</h2>
       <div class="settings-item">
         <span class="settings-label">Appearance</span>
         <div class="radio-group">
           <label class="radio-label">
             <input type="radio" name="theme" value="light" />
             <span>Light Mode</span>
           </label>
           <label class="radio-label">
             <input type="radio" name="theme" value="dark" />
             <span>Dark Mode</span>
           </label>
         </div>
       </div>
     </div>`,
    6,
    300,
  );

  const win = windows.settings;
  if (!win.dataset.wired) {
    win.dataset.wired = "true";
    
    // Set current theme radio button
    const currentTheme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    win.querySelectorAll('input[name="theme"]').forEach(radio => {
      if (radio.value === currentTheme) {
        radio.checked = true;
      }
    });

    // Apply theme change on radio selection
    win.addEventListener("change", (event) => {
      const target = event.target;
      if (target.matches('input[name="theme"]')) {
        applyTheme(target.value);
        try {
          localStorage.setItem(THEME_KEY, target.value);
        } catch {}
      }
    });
  }
}

function renderCalendar(targetYear, targetMonth) {
  const today = new Date();
  const year = targetYear ?? today.getFullYear();
  const month = targetMonth ?? today.getMonth(); // 0-11

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // 0-6 (Sun-Sat)
  const prevMonthDays = new Date(year, month, 0).getDate();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const prevYear = month === 0 ? year - 1 : year;
  const prevMonth = month === 0 ? 11 : month - 1;
  const nextYear = month === 11 ? year + 1 : year;
  const nextMonth = month === 11 ? 0 : month + 1;

  let html = `
    <div class="cal-header">
      <h3 class="cal-title">${monthNames[month]} ${year}</h3>
      <div class="cal-nav">
        <button type="button" onclick="updateCalendar(${prevYear}, ${prevMonth})">&lt;</button>
        <button type="button" onclick="updateCalendar()">Today</button>
        <button type="button" onclick="updateCalendar(${nextYear}, ${nextMonth})">&gt;</button>
      </div>
    </div>
    <div class="cal-grid">
  `;

  dayNames.forEach(day => {
    html += `<div class="cal-weekday">${day}</div>`;
  });

  for (let i = firstDay - 1; i >= 0; i--) {
    html += `
      <div class="cal-cell muted">
        <span class="cal-day-num">${prevMonthDays - i}</span>
      </div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const isToday =
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();

    html += `
      <div class="cal-cell${isToday ? " today" : ""}">
        <span class="cal-day-num">${day}</span>
      </div>`;
  }

  const totalCells = firstDay + daysInMonth;
  const remainingCells = (7 - (totalCells % 7)) % 7;
  for (let nextDay = 1; nextDay <= remainingCells; nextDay++) {
    html += `
      <div class="cal-cell muted">
        <span class="cal-day-num">${nextDay}</span>
      </div>`;
  }

  html += `</div>`;
  return html;
}

function updateCalendar(targetYear, targetMonth) {
  const container = document.querySelector(".cal-container");
  if (container) {
    container.innerHTML = renderCalendar(targetYear, targetMonth);
  }
}

function showCalendar() {
  const calendarHTML = `<div class="cal-container">${renderCalendar()}</div>`;
  openWindow("calendar", "Calendar", calendarHTML, 6, 460);
}

function showPhotos() {
  const gridItems = ALL_PROJECT_IMAGES.map(
    ({ file, path }) =>
      `<div class="ph-item" data-path="${path}" role="button" tabindex="0">
         <img src="${path}" data-path="${path}" alt="${file.name}" loading="lazy" decoding="async" />
         <span title="${file.name}">${fileLabel(file.name)}</span>
       </div>`,
  ).join("");

  const html = gridItems
    ? `<div class="ph-scroll">${gridItems}</div>`
    : `<div class="photos-empty">No images found in your projects.</div>`;
  const win = openWindow("photos", "Photos", html, 10, 600, {
    startCol: 2,
    top: 40,
  });

  if (!win.dataset.wired) {
    win.dataset.wired = "true";
    showMissingImages(win);

    win.addEventListener("dblclick", (event) => {
      const item = event.target.closest(".ph-item");
      if (item) openViewer(ALL_PROJECT_IMAGES, item.dataset.path);
    });
  }
}

const DESTINATIONS = {
  notepad: showNotepad,
  work: () => showExplorer(["work"]),
  ui: () => showExplorer(["work", "INRD"]),
  vfx: () => showExplorer(["work", "AVG"]),
  intro: showIntro,
  settings: showSettings,
  reminders: showCalendar,
  photos: showPhotos,
};

function go(key) {
  (DESTINATIONS[key] || DESTINATIONS.notepad)();
}

/* ==========================================================
   Desktop icons
   ========================================================== */
const desktopIcon = ([art, label, key]) => {
  const { src, width, height } = DESKTOP_ART[art];
  return `
    <div class="ico" data-k="${key}" role="button" tabindex="0">
      <img class="ico-img" src="${src}" alt="" style="--w:${width};--h:${height}" draggable="false" />
      <span>${label}</span>
    </div>`;
};

$("#icons").innerHTML = DESKTOP_ICONS.map(desktopIcon).join("");

$$(".ico").forEach((el) => {
  el.addEventListener("click", () => {
    $$(".ico").forEach((i) => i.classList.remove("sel"));
    el.classList.add("sel");
    if (isMobile() || window.matchMedia("(pointer: coarse)").matches) {
      go(el.dataset.k);
    }
  });
  el.addEventListener("dblclick", () => go(el.dataset.k));
});

$("#desk").addEventListener("pointerdown", (event) => {
  if (event.target.id === "desk") {
    $$(".ico").forEach((i) => i.classList.remove("sel"));
  }
});

/* ==========================================================
   Dock
   ========================================================== */
$("#dock").innerHTML = DOCK_ITEMS.map(
  ([key, name, art]) =>
    `<div class="di" data-k="${key ?? ""}" data-n="${name}" role="button" tabindex="0" aria-label="${name}"${key ? "" : ' aria-disabled="true"'}><img src="icons/dock_${art}.png" alt="" draggable="false" /></div>`,
).join("");

const dockItems = $$(".di");
const baseSize = () => (isMobile() ? 34 : 40);

dockItems.forEach((item) => {
  item.addEventListener("click", () => {
    const key = item.dataset.k;
    if (!key || !DESTINATIONS[key]) return; // placeholder or unknown destination
    item.classList.remove("bounce");
    void item.offsetWidth; // restart the CSS animation
    item.classList.add("bounce");
    setTimeout(() => DESTINATIONS[key](), 280);
  });
});

// Magnification: icons grow as the pointer gets close.
$("#dock").addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") return;
  const base = baseSize();

  dockItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const distance = Math.abs(event.clientX - (rect.left + rect.width / 2));
    const size = Math.max(base, base * 1.5 - distance * 0.3);
    item.style.width = item.style.height = `${size}px`;
  });
});

$("#dock").addEventListener("pointerleave", () => {
  dockItems.forEach((item) => {
    item.style.width = item.style.height = "";
  });
});

// Dock tiles whose window has a different id.
const DOCK_WINDOW = { work: "explorer" };

function updateDockState() {
  const openIds = Object.keys(windows);
  dockItems.forEach((item) => {
    const key = item.dataset.k;
    item.classList.toggle(
      "run",
      (key !== "" && openIds.includes(DOCK_WINDOW[key] ?? key)),
    );
  });
}

/* ==========================================================
   Keyboard support and start-up
   ========================================================== */
document.addEventListener("keydown", (event) => {
  if (!bootDone) return;
  const typing = event.target.matches("input, textarea");
  const focused = (id) =>
    windows[id] &&
    windows[id].style.display !== "none" &&
    !windows[id].classList.contains("back");

  // Image Viewer: arrow keys step through the images.
  if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && focused("viewer")) {
    event.preventDefault();
    stepViewer(event.key === "ArrowRight" ? 1 : -1);
    return;
  }

  // Explorer: Backspace or Alt+Left goes back, Alt+Right goes forward.
  if (
    focused("explorer") &&
    !typing &&
    (event.key === "Backspace" ||
      (event.altKey && (event.key === "ArrowLeft" || event.key === "ArrowRight")))
  ) {
    event.preventDefault();
    const forward = event.altKey && event.key === "ArrowRight";
    if (explorerStep(forward ? 1 : -1)) renderExplorer(windows.explorer);
    return;
  }

  if (
    event.key.toLowerCase() === "g" &&
    !typing &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.altKey
  ) {
    toggleGrid();
    return;
  }

  if (event.key !== "Enter" && event.key !== " ") return;
  const target = event.target.closest('[role="button"]');
  if (!target) return;

  event.preventDefault();
  if (target.matches(".ico, .item, .ph-item")) {
    target.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
  } else {
    target.click();
  }
});

// Format: Mon Nov 23 1:54PM
/* ----------------------------------------------------------
   Light and dark theme. The contrast icon in the top bar switches it, and
   the choice is remembered in this browser. Dark is the default.
   ---------------------------------------------------------- */
const THEME_KEY = "portfolio-theme";

function applyTheme(theme) {
  const light = theme === "light";
  document.documentElement.dataset.theme = light ? "light" : "dark";
  const button = $("#theme");
  button.setAttribute("aria-pressed", String(light));
  button.setAttribute(
    "aria-label",
    light ? "Switch to dark mode" : "Switch to light mode",
  );
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(THEME_KEY);
} catch {
  // Storage can be blocked; the theme then lasts for this visit only.
}
applyTheme(savedTheme);

$("#theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Ignore: see above.
  }
});

function updateClock() {
  const now = new Date();
  const part = (options) => now.toLocaleString("en-US", options);
  const time = now
    .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    .replace(/\s/g, "");
  $("#clk").textContent =
    `${part({ weekday: "short" })} ${part({ month: "short" })} ${now.getDate()} ${time}`;
}

updateClock();
updateDockState();
setInterval(updateClock, 15000);

/* ==========================================================
   Boot sequence: about 8 seconds, then the desktop loads.
   Each step is [milliseconds from start, HTML, CSS class].
   Click or press any key to skip.
   ========================================================== */
const BOOT_STEPS = [
  [0, '<span class="cur">_</span>Loading, please wait...'],
  [700, ""],
  [700, "[2.6501058239144962] sd 0:0:0:0:0:0"],
  [1200, "Valid directory"],
  [2000, ""],
  [2000, "[0.192039402] init_design_portfolio"],
  [2400, "[0.239230320] init_case_studies"],
  [2800, "[0.136340404] NetTag: Collection = c0v4"],
  [3600, ""],
  [3600, "c:\\documents"],
  [4200, ""],
  [4200, '<span class="hl">Started:</span> Building website layout'],
  [4700, '<span class="hl">Started:</span> Gathering typography'],
  [5200, "Checking device compatibility"],
  [6000, ""],
  [6000, 'STATUS = <span class="hl">COMPLETE</span>'],
  [6400, ""],
  [6400, "- ".repeat(44), "dash"],
  [6700, ""],
  [6700, "This webpage is best experienced on a personal computer or laptop.", "note"],
];
const BOOT_END = 7800;

const boot = $("#boot");
const bootTimers = [];
let bootDone = false;

function finishBoot() {
  if (bootDone) return;
  bootDone = true;
  bootTimers.forEach(clearTimeout);
  boot.classList.add("done");
  setTimeout(() => {
    boot.remove();
    showIntro();
  }, 500);
}

BOOT_STEPS.forEach(([time, html, cls = ""]) => {
  bootTimers.push(
    setTimeout(() => {
      const line = document.createElement("div");
      line.className = `line ${cls}`;
      line.innerHTML = html;
      boot.appendChild(line);
    }, time),
  );
});

bootTimers.push(setTimeout(finishBoot, BOOT_END));
boot.addEventListener("click", finishBoot);
document.addEventListener("keydown", finishBoot, { once: true });
