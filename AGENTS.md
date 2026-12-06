# Project guardrails and acceptance criteria

## Scope

- This is a static personal portfolio for Akhmet Tolegen, a KBTU Information Systems student, prepared for Software Engineering TSIS #01.
- Keep the root directly uploadable to InfinityFree `htdocs`; do not add a build step, runtime, backend, external font request, or third-party dependencies.
- Preserve the requested file and folder structure. Make changes only when they support this site's requirements.

## Truthfulness and privacy

- Use only supplied facts: KBTU / Information Systems, Karaganda BIL (Караганда БИЛ), the three completed subjects, the two named projects, public GitHub profile, public contact email, and stated future interests.
- Keep project cards focused on project names, brief neutral descriptions, and repository links. Do not include team attribution or team details in the website copy.
- Do not invent grades, awards, metrics, roles, technologies, dates, hobbies presented as established facts, or personal details. Describe extracurricular interests as interests, not achievements.
- Do not publish home address, phone number, personal IDs, grades, or official documents. Do not collect or store contact messages. Warn visitors not to include sensitive data.
- Never add login, registration, or fake authentication.

## Language parity

- Keep all visible content, navigation, buttons, validation messages, footer, document title, description, and accessible labels available in Kazakh (`kk` / KZ), Russian (`ru` / RU), and English (`en` / EN).
- Whenever a user-facing string is added or changed, update all three dictionaries in `js/i18n.js`.
- Preserve UTF-8 and test Kazakh characters `ә, ғ, қ, ң, ө, ұ, ү, һ, і` and Cyrillic rendering.
- A language change must not discard the current scroll or section context.
- Translate new theme controls, project disclosures, interaction labels, and future status copy in all three dictionaries before shipping.

## Accessibility and responsive behavior

- Maintain semantic HTML, one page-level `h1`, logical section headings, keyboard-operable controls, visible focus, descriptive link purposes, localized accessible names, and accessible form errors/status.
- Maintain readable contrast, reduced-motion support, and responsive layouts without horizontal overflow at 375px and desktop widths (1280px+).
- Keep transitions subtle and nonessential to comprehension.
- Use the dark palette by default and maintain at least 4.5:1 contrast for normal text in both themes.
- Cursor physics is decorative only: gate it to fine pointers above 640px and disable it for reduced motion; preserve the system cursor and keep the overlay `aria-hidden` with `pointer-events: none`.
- Ambient glow, hero entrance/orbit motion, timeline progress, card reveals, and hover feedback are decorative; disable nonessential motion under `prefers-reduced-motion` and hide cursor-following effects on coarse pointers/small screens.
- Full-page ambient shapes must remain behind content, low contrast, and `pointer-events: none`; stop their animation for reduced-motion users.
- Keep the two “IS” orbit dots moving clockwise by default and reverse their coordinate-update direction on pointer enter; do not reset their current positions. Pause the requestAnimationFrame loop when the orbit is offscreen or the document is hidden. Keep the halo decorative and behind the orbit.
- Avoid continuous animation loops: request frames only while the spring follower is moving, cache target geometry outside pointer-move work, and clean up observers/listeners when the page is discarded.
- Reveal content only when IntersectionObserver is available and motion is allowed; content must remain visible without JavaScript or when reduced motion is requested.
- Keep the Past / Now / Future timeline grounded in the supplied education and study-plan facts; pointer hover, keyboard focus, and click/tap must all select the corresponding translated detail.

## Acceptance criteria

### Functional requirements

- **FR-01** Present the supplied name, university, major, and prior school accurately.
- **FR-02** Present all three completed subjects without grades.
- **FR-03** Link both project repositories and the personal GitHub profile with neutral, accurate project descriptions.
- **FR-04** Present truthful interests and the three supplied future study/career areas.
- **FR-05** Provide KZ/RU/EN switching from the sticky header without losing page position.
- **FR-06** Localize visible page copy, metadata, accessible labels, and client-side validation across all supported languages.
- **FR-07** Validate contact fields client-side and prepare a safe `mailto:ak_tolegen@kbtu.kz` message.
- **FR-08** Publish the concise privacy statement; no authentication or message storage.
- **FR-09** Provide a dark-default theme toggle with localized accessible labels and optional locally remembered preference.
- **FR-10** Provide active-section navigation feedback.
- **FR-11** Provide optional spring cursor/magnetic interactions only on capable desktop pointers.
- **FR-12** Present a localized Past / Now / Future timeline for Karaganda BIL, KBTU / Information Systems, and the supplied future plans.

### Non-functional requirements

- **NFR-01** Root is static-host-ready and has no build step.
- **NFR-02** UTF-8 supports Kazakh and Cyrillic characters.
- **NFR-03** Responsive layout works at 375px and 1280px+ with no horizontal overflow.
- **NFR-04** Semantic structure, keyboard access, visible focus, and accessible status/error feedback.
- **NFR-05** High contrast, restrained academic/engineering styling, subtle transitions, and reduced-motion handling.
- **NFR-06** No fabricated facts, grades, awards, metrics, or private data.
- **NFR-07** Include project overview, deployment, privacy, licensing, and Mermaid/PlantUML documentation.
- **NFR-08** Keep normal text contrast at or above 4.5:1 in dark and light themes.
- **NFR-09** Disable cursor physics and nonessential reveal motion for reduced-motion users and coarse-pointer devices.
- **NFR-10** Keep the cursor overlay non-interactive and avoid per-frame layout reads or idle animation loops.

## Review evidence expectations

- Verify dictionary parity mechanically: every translation key used by the HTML exists for `kk`, `ru`, and `en`.
- Verify `document.documentElement.lang`, `<title>`, and description after each language selection.
- Use browser inspection at 375px and 1280px+; a static source review alone cannot certify layout overflow or focus behavior.
- Verify dark by default, theme-toggle keyboard operation and translated accessible name, light palette persistence, active navigation, project disclosure operation, and reveal behavior.
- Verify coarse-pointer and reduced-motion modes show no cursor physics and no forced reveal animation.
- Verify timeline details change on pointer entry, keyboard focus, and touch/click in all three languages.
- Confirm external links use HTTPS and `rel="noopener noreferrer"` when opened in a new tab.
- Confirm no secrets, login UI, analytics, or message collection endpoint is present.
- Live hosting and HTTPS checks require deployment access and must be recorded separately from local review.

### User stories

- **US-01** As a visitor, I can understand Akhmet's academic background.
- **US-02** As a visitor, I can review his completed subjects.
- **US-03** As a visitor, I can open both project repositories and his GitHub profile.
- **US-04** As a visitor, I can switch among KZ, RU, and EN while staying at the same section.
- **US-05** As a visitor, I can prepare a validated email without submitting it to a site backend.
- **US-06** As a visitor, I can see what personal information the site does not publish or collect.
