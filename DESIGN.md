# Design System: Askani Rakshitha — Engineering Student Portfolio
**Project ID:** `projects/askani-rakshitha-portfolio`
**Author:** Askani Rakshitha (Information Science & Engineering, Acharya Institute of Technology)

---

## 1. Visual Theme & Atmosphere
- **Atmospheric Philosophy:** High-contrast Cosmic Dark Purple-Charcoal Developer Aesthetic inspired by `soumyajit.vercel.app` & `ashutoshhathidara.com`. Evokes precision, academic depth, and cutting-edge software craft against a subtle starry night backdrop.
- **Mood:** Immersive, cosmic, high-signal, utilitarian yet refined with glowing orchid-purple accents.
- **Elevation & Depth:** Layered cosmic plum-black surfaces with subtle glassmorphic backdrop filters (`backdrop-blur-md`), whisper-soft border illumination (`border-[#2d224a]` and `border-[#c770f0]/30`), and glowing starfield constellation backdrops.

---

## 2. Color Palette & Roles

| Semantic Role | Descriptive Name | Hex Code | Purpose & Function |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | Deep Cosmic Plum-Black | `#0e091a` | Primary dark starry page backdrop |
| **Surface Alt** | Midnight Obsidian Violet | `#130d20` | Secondary container, navbar & footer background |
| **Card Surface** | Elevated Deep Plum | `#171128` | Project, timeline & skill cards container surface |
| **Card Border** | Muted Amethyst Border | `#2d224a` | Card boundary & structural dividers |
| **Primary Accent** | Vibrant Orchid Purple | `#c770f0` | Primary CTA button, brand mark, monogram stroke, active glow |
| **Secondary Accent** | Electric Violet | `#a855f7` | Secondary strokes, accents, hover highlights |
| **Tertiary Accent** | Soft Lavender Glow | `#e0aaff` | Hover text highlights & soft glow badges |
| **Text Primary** | Pure Crisp White-Lilac | `#f5f3ff` | Headings, hero greeting, high-contrast labels |
| **Text Secondary** | Muted Cool Lavender | `#b4abcc` | Paragraph text, project descriptions, captions |
| **Muted Detail** | Dim Cosmic Slate | `#8a7ea6` | Subtle timestamps, secondary metadata |

---

## 3. Typography Rules
- **Display & Headings:** `Plus Jakarta Sans` / `Inter` (`font-bold`, `tracking-tight`), crisp white & orchid-purple contrast against cosmic plum-black backgrounds.
- **Body & Prose:** `Plus Jakarta Sans`, clean leading (`leading-relaxed`), medium contrast cool lavender (`#b4abcc`) for maximum reading comfort.
- **Monogram & Code Tags:** `JetBrains Mono` / monospace (`font-mono`, `tracking-widest`), uppercase letterforms for technical badges and typewriter subtitles.
- **Splash Monogram Typography:** Custom geometric SVG path rendering for "AR" monogram with clean, tracked-out subtitle (`tracking-[0.38em]`).

---

## 4. Component Stylings

### Preloader / Splash Screen
- **Backdrop:** Fullscreen opaque `#0e091a` z-index 50 overlay.
- **Monogram Centerpiece:** Geometric hexagonal SVG enclosing stylized interlocking "A" and "R" paths in orchid-purple (`#c770f0`) and electric violet (`#a855f7`).
- **Animation:** `stroke-dasharray` and `stroke-dashoffset` path-drawing animation (2.0s duration), pulsing purple bloom filter, followed by smooth letter-spacing expand for "ASKANI RAKSHITHA".
- **Exit Transition:** Smooth upward opacity & scale fade-out unveiling the main site.

### Top Navigation Bar
- **Header:** Sticky top-0 glassmorphism (`bg-[#130d20]/90 backdrop-blur-md border-b border-[#2d224a]/80`).
- **Logo:** Bold `"Ar."` brand mark in vibrant orchid purple (`#c770f0`).
- **Navigation Links:** Numbered monospace links (`01. Home`, `02. About & Skills`, `03. Projects`, `04. Leadership`, `05. Resume`) with `#c770f0` hover highlights.

### Hero Section
- **Background:** Deep cosmic purple gradient (`#130d20` to `#0e091a`) with subtle starry white & lavender constellation particle canvas.
- **Greeting & Headline:** `"Hi There! 👋🏻"` with animated waving hand, followed by `"I'M ASKANI RAKSHITHA"` with `"ASKANI RAKSHITHA"` in bold uppercase `#c770f0`.
- **Dynamic Typewriter Subtitle:** Cycling smoothly through:
  - *"Information Science & Engineering Undergraduate"*
  - *"Prompt Engineer"*
  - *"AI/ML Builder"*
  - *"Full-Stack Developer"*
- **Illustration:** Custom isometric developer-at-desk SVG graphic in matching purple/slate tones with floating `</>` code window, laptop, coffee cup, and potted plant.
- **Actions:** Dual high-contrast buttons:
  - Primary: "View Projects" (`bg-[#c770f0] text-[#0e091a] font-bold hover:shadow-[#c770f0]/45`).
  - Secondary: "Download Resume" (`border border-[#c770f0]/60 text-[#c770f0] hover:bg-[#c770f0]/10`).

### Skillset Matrix, Featured Projects, Leadership Timeline & Resume
- **Cards:** Deep `#171128` cards with `#2d224a` borders and `#c770f0` glowing hover elevation, keeping all structure, hover lifts, and animations consistent across the entire landing page.
