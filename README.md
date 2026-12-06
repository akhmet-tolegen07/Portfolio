# Akhmet Tolegen — Student Portfolio

A lightweight, static personal website for Akhmet Tolegen, a KBTU Information Systems student. It presents his learning portfolio, projects, areas of interest, future study plans, and public contact channels.

## File structure

```text
akhmet-tolegen-site/
├── README.md
├── AGENTS.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── i18n.js
│   └── main.js
├── assets/
│   └── favicon.svg
└── docs/
    └── diagrams/
        ├── sequence.mmd
        └── component.puml
```

## Trilingual architecture

The site supports Kazakh (`kk`, shown as KZ), Russian (`ru`, RU), and English (`en`, EN). `js/i18n.js` contains page copy and metadata for all three languages. `js/main.js` applies the selected dictionary to visible text, accessible labels, the document language, title, description, theme control, timeline details, and contact validation. The sticky header language buttons switch in place without navigating away from the current section; the preference is saved locally when browser storage is available. UTF-8 is declared in the HTML document.

UTF-8 sanity sample: `ә ғ қ ң ө ұ ү һ і`.

## Theme and interaction behavior

The page defaults to a high-contrast dark theme. The header toggle switches to a light palette and remembers the choice locally when storage is available. Slow, low-contrast ambient shapes drift behind the full page and never intercept pointer input. On desktop fine-pointer devices, a decorative cursor follower uses a damped spring (stiffness 210, damping 25), with a soft ambient glow and restrained magnetic offset for links and buttons. The animation frame runs only while the follower settles. Interactive target geometry is cached on pointer entry. In the hero orbit, two dots use requestAnimationFrame coordinate updates to circle clockwise around “IS”; hovering reverses their direction without resetting position. The orbit loop pauses when offscreen or the document is hidden, and a soft halo glows behind it. The hero also uses a brief entrance; cards reveal with a stagger and project/plan rows have subtle hover feedback. The navigation indicates the section in view. The Past / Now / Future timeline selects its matching information when a pointer enters a milestone, a keyboard user focuses it, or a visitor activates it by click/tap; its progress beam moves to the selected point. Timeline facts are limited to the supplied school, university/major, and future study plans.

Cursor physics, magnetic movement, and the cursor glow are disabled for coarse pointers, viewports at or below 640px, and `prefers-reduced-motion: reduce`. All animated shapes and decorative hero loops stop for reduced motion. The follower, glow, and background field are `aria-hidden` and use `pointer-events: none`; the system cursor remains visible. All effects are decorative and do not control access to content.

## Local preview

No build step or package installation is required. Open `index.html` directly in a modern browser, or serve this folder with any static HTTP server. For example, from the project directory run `python -m http.server 8000`, then visit `http://localhost:8000`.

## InfinityFree HTTPS deployment

1. Create or open the InfinityFree hosting account and confirm the domain/subdomain is active.
2. Enable HTTPS/SSL for the domain in the hosting control panel and allow certificate provisioning to complete.
3. Upload the contents of this project folder (including `index.html`, `css`, `js`, `assets`, and `docs`) into the account's `htdocs` directory. Do not upload an enclosing extra folder level.
4. Visit the HTTPS URL and confirm the page, language switching, project links, and contact email link load correctly.
5. If HTTP does not redirect automatically, configure HTTPS redirection using the host-supported method after SSL is active.

All site assets are relative static files. There is no server-side application, database, build output, external font request, or third-party runtime dependency. The stylesheet uses system font stacks so the page remains available without a network connection.

## Privacy boundaries

Only the supplied public email and GitHub profile are shown. The site does not collect or store form submissions: the validated client-side form prepares a `mailto:` message in the visitor's email application. The visitor's mail app and mail provider handle any message after that point. Visitors are asked not to include sensitive personal data. No home address, phone number, personal IDs, grades, or official documents are published or collected by the site. Ordinary browser and hosting-provider access logs may exist independently of the page code.

## Review and verification

Before release, check all navigation anchors, KZ/RU/EN switching, localized document title/description, theme-toggle names, project details and form errors, the mailto handoff, external GitHub links, and keyboard focus. Inspect at 375px and 1280px+ for clipping and horizontal overflow; verify reduced-motion behavior, coarse-pointer fallback, and UTF-8 Kazakh/Cyrillic rendering. After deployment, verify the active InfinityFree subdomain serves the page over HTTPS and every relative asset returns successfully. See `AGENTS.md` for acceptance criteria.

## Licensing

The original site code and documentation are provided for educational use. No third-party paid dependency or external runtime dependency is required. The project links to external GitHub repositories; their contents and licenses are governed by those repositories.
