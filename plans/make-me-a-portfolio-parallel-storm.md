# reactbits.dev Integration — Akram El Asouly Portfolio

## Context

The portfolio is complete with the terminal dark aesthetic, numbered sections, stats bar, skills table, and project cards. The user asked to "take from reactbits.dev" — integrate components from the DavidHDev/react-bits GitHub library. Four components were selected that fit the hacker/terminal aesthetic perfectly. All will be inlined directly into `App.tsx` (no separate files needed). The design system and content stay unchanged.

---

## Selected Components

| Component | Source | Integration Point |
|---|---|---|
| **LetterGlitch** | `src/ts-tailwind/Backgrounds/LetterGlitch/` | Full-page background canvas — replaces SVG noise + scanline |
| **SpotlightCard** | `src/ts-tailwind/Components/SpotlightCard/` | Wrapper on each project card — mouse-tracked radial glow |
| **ClickSpark** | `src/ts-tailwind/Animations/ClickSpark/` | Page-wide wrapper — spark particles on every click |
| **DecryptedText** | `src/ts-tailwind/TextAnimations/DecryptedText/` | Hero name — scramble-then-reveal on load (replaces typewriter) |

---

## Implementation Plan

### 1. LetterGlitch — Background

Inline the full component (canvas-based, uses `requestAnimationFrame`). Place it as a `fixed` full-viewport layer behind everything else (`z-index: -1`).

Props for terminal aesthetic:
```tsx
<LetterGlitch
  glitchColors={["#080808", "#22c55e", "#0a1a0e"]}
  glitchSpeed={60}
  outerVignette={true}
  centerVignette={false}
  smooth={true}
/>
```

Remove: `<div className="scanline-el" />`, `.scanline-el` CSS, `.noise-bg::before` CSS, `noise-bg` class from wrapper div.

The LetterGlitch outer div should be `fixed inset-0 -z-10 pointer-events-none`.

### 2. SpotlightCard — Project Cards

Inline the component. Reconstruct from description (source was summarized):
```tsx
function SpotlightCard({ children, className = "", spotlightColor = "rgba(34, 197, 94, 0.08)" }: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(0.6)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 80%)`
        }}
      />
      {children}
    </div>
  );
}
```

Wrap each project card's outer `motion.div` with `<SpotlightCard>` — keep all existing classes on the inner div.

Use `spotlightColor="rgba(34, 197, 94, 0.07)"` for the green terminal glow.

### 3. ClickSpark — Page-wide

Inline the full component (canvas-based, uses `ResizeObserver` + `requestAnimationFrame`).

Wrap the entire page content (the outermost `<div>` inside the `<>` fragment):
```tsx
<ClickSpark sparkColor="#22c55e" sparkSize={8} sparkRadius={20} sparkCount={8} duration={500}>
  {/* all existing page content */}
</ClickSpark>
```

The ClickSpark wrapper needs `w-full min-h-screen` to cover the full page.

### 4. DecryptedText — Hero Name

Inline a DecryptedText component that scrambles through random chars and reveals the final text. Trigger on view (IntersectionObserver). Replaces the `useTypewriter` hook and the `{heroName}` rendering.

Implementation:
```tsx
function DecryptedText({ text, speed = 40, revealDelay = 800, skip = false }: {
  text: string; speed?: number; revealDelay?: number; skip?: boolean;
}) {
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&*()-_+=/";
  const [displayed, setDisplayed] = useState(skip ? text : Array(text.length).fill(" ").join(""));
  const [revealed, setRevealed] = useState(new Set<number>());
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (skip) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setActive(true); observer.disconnect(); }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [skip]);

  useEffect(() => {
    if (!active || skip) return;
    let frame: ReturnType<typeof setTimeout>;
    const scrambleInterval = setInterval(() => {
      setDisplayed(
        text.split("").map((char, i) =>
          revealed.has(i) || char === " " ? char : CHARS[Math.floor(Math.random() * CHARS.length)]
        ).join("")
      );
    }, speed);

    const revealTimeout = setTimeout(() => {
      clearInterval(scrambleInterval);
      let i = 0;
      const revealNext = () => {
        if (i >= text.length) return;
        setRevealed(prev => new Set([...prev, i]));
        i++;
        frame = setTimeout(revealNext, speed * 1.2);
      };
      revealNext();
    }, revealDelay);

    return () => { clearInterval(scrambleInterval); clearTimeout(revealTimeout); clearTimeout(frame); };
  }, [active, skip, text, speed, revealDelay, revealed]);

  return <span ref={ref}>{displayed}</span>;
}
```

Replace in hero:
```tsx
<h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-none tracking-tight mb-5">
  <DecryptedText text="Akram El Asouly" speed={40} revealDelay={600} skip={shouldReduce} />
  <BlinkingCursor visible={!shouldReduce} />
</h1>
```

Remove `useTypewriter` hook and `heroName`/`nameDone` state.

---

## Files to Modify

| File | Change |
|---|---|
| `src/app/App.tsx` | Inline 4 components, integrate into existing layout |

No changes needed to `theme.css` or `fonts.css`.

---

## Verification

- [ ] Background: LetterGlitch renders behind all content with green glitch chars visible at low opacity
- [ ] Click anywhere on page: green sparks radiate from click point
- [ ] Hero loads: name scrambles through random chars, then reveals letter by letter
- [ ] Hover over a project card: radial green spotlight follows cursor
- [ ] Mobile (375px): all above features work; LetterGlitch fills viewport; ClickSpark covers scroll area
- [ ] `prefers-reduced-motion`: DecryptedText shows text immediately, animations suppressed
- [ ] No TS errors, no console errors

---

Previous design upgrade work is already implemented in `src/app/App.tsx` (stats bar, numbered sections, skills table, project file paths, ambient glow, noise texture, footer sys stats, WCAG contrast fixes, mobile nav).



**Research basis:**
- WCAG 2.2 contrast requirements (4.5:1 normal text, 3:1 large/UI elements)
- 8px baseline grid for spacing rhythm
- Type scale hierarchy (4 distinct levels minimum)
- Terminal/CLI design reference patterns from production portfolio projects
- Accessibility: `prefers-reduced-motion`, focus-visible, 44px touch targets

---

## Current State Audit (problems to fix)

### 1. Typography — flat, no real hierarchy
- Hero name is large, but **every other text level is `xs` or `sm`** — section headers, body, chips, captions all feel the same weight
- Body `line-height` is effectively default (~1.5) — too tight for paragraph reading; WCAG and professional practice calls for 1.6–1.7 on body copy
- Section prompt labels (`$ cat about.txt`) are not visually distinct enough from body content — they're the same size as body text

### 2. Contrast — two failures
- `--muted-foreground: #737373` on `#0c0c0c` = **~4.26:1** — just below the 4.5:1 WCAG AA threshold for normal-size text
- Chip text `text-primary/80` (`#22c55e` at 80%) on `#111111` card = borderline; full `text-primary` would be safer and bolder

### 3. Color — single-dimension palette
- Only one accent color (green). Real terminals use color-coding: green = success/primary, amber/yellow = warnings/paths, blue = directories. The current page already uses `text-blue-400` once (in the hero prompt path) but inconsistently.
- Background-to-card delta is tiny: `#0c0c0c` → `#111111`. Cards barely lift off the page.

### 4. Layout — purely linear, no depth
- The page is a single column of stacked sections with no visual rhythm variation. Good designers break monotony with **asymmetric moments** or **accent structure** — e.g., a numbered section label system, or a brief stats callout between hero and about.
- Skills section is a chip soup — no clear visual structure. The `drwxr-xr-x` prefix reads as noise rather than structure.
- Project cards have no file-path or path metaphor in the header — a missed terminal idiom.

### 5. Missing craft details
- **No `prefers-reduced-motion`** — all animations fire regardless of system setting
- **No `focus-visible` styles** — keyboard navigation is invisible
- **No noise/texture** — the flat `#0c0c0c` background has no depth
- **No ambient glow** on hero — the name sits flat with no phosphor-screen feel
- **Touch targets** — some nav links and chips are below 44px height
- **No stats callout** — a quick `2 labs · 1 cert · 0 degrees` line would instantly communicate Akram's profile
- **Footer is weak** — just two echo lines; could be a proper system-stats line

---

## Design Upgrade Plan

### A. Typography Scale (4 levels)

| Level | Usage | Classes |
|---|---|---|
| Display | Hero name | `text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight` |
| Section label | Numbered section headers (`01 / about`) | `text-[10px] tracking-[0.25em] uppercase text-muted-foreground` |
| Body | Card descriptions, about text | `text-sm leading-[1.7]` |
| Caption | Chips, timestamps, file annotations | `text-[11px] leading-none` |

Section headers become **numbered + uppercased small-caps labels** instead of `$ cat file.txt` prompts. The prompt idiom moves *inside* the section as a secondary decorative line, not the header itself. This separates decoration from navigation.

### B. Color Depth — Three-accent terminal palette

```css
--background: #080808;          /* darker ground */
--card:        #0e0e0e;          /* more distinct from bg */
--foreground:  #d4d4d4;          /* unchanged — passes AA */
--muted-foreground: #8c8c8c;    /* raised from #737373 to pass 4.5:1 AA */
--primary:     #22c55e;          /* green — success / interactive */
--secondary-accent: #f59e0b;     /* amber — highlights, dates, status dots */
--tertiary-accent: #60a5fa;      /* blue — paths, directories (already used) */
--border:      rgba(34,197,94,0.12);  /* slightly reduced for subtlety */
```

Use amber for: the `[OPEN TO WORK]` badge, section numbers, highlight annotations.
Use blue for: file paths, directory names, the `~` in the terminal prompt.
Keep green for: chips, interactive hover states, primary CTA links.

### C. Noise Texture + Ambient Glow

**Noise:** SVG-based grain pattern at 3% opacity over the background — adds depth without visual clutter.
```css
background-image: url("data:image/svg+xml,..."); /* inline SVG noise */
background-size: 200px 200px;
opacity: 0.03;
```

**Hero glow:** A `::before` pseudo-element (or `div`) behind the hero name with:
```css
background: radial-gradient(ellipse 600px 300px at 50% 0%, rgba(34,197,94,0.07), transparent);
```
This creates the phosphor-screen ambient effect that makes terminal portfolios feel alive.

### D. Section Structure — Numbered + Anchored

Replace `TerminalPrompt` component with a two-line section header:
```
01 / ABOUT                       ← small-caps label, amber number
─────────────────                ← full-width hairline rule
```
This is cleaner, more scannable, and reads like a properly formatted manual page or technical document.

### E. Stats Bar (new section between hero and about)

A single-line strip of quick facts that loads after the hero:
```
02 labs built  ·  01 cert  ·  03 languages  ·  0 formal degrees
```
Each stat animated as a number count-up on load. This is a high-signal, low-word way to communicate Akram's profile instantly.

### F. Skills Section — Structured Table Layout

Replace chip-soup with a two-column definition list styled as `ls -la` output:

```
identity_access/    Active Directory  Group Policy  Entra ID  Conditional Access  MFA
device_mgmt/        Intune  Autopilot  Compliance Policies  Config Profiles
...
```

Left column: directory-style category name (fixed width, dimmed).
Right column: chips in a wrapping flex row.
This is more scannable and more authentically terminal-structured.

### G. Project Cards — File Path Header

Add a path line above the project name:
```
~/projects/HelpDeskLab
```
Styled as the blue path in the terminal prompt. The project name then becomes the "current directory" heading. Adds depth and keeps the metaphor tight.

### H. Accessibility & Motion

- Wrap all `motion` animations in `useReducedMotion()` hook from `motion/react` — if user has `prefers-reduced-motion: reduce`, skip entrance animations entirely (still allow hover states)
- Add explicit `focus-visible:outline-primary focus-visible:outline-1` to all interactive elements
- Ensure all nav links and project card CTAs have `min-h-[44px]` or `py-3` to meet touch target requirements

### I. Footer — System Stats Line

```
sys  ·  uptime 00:00:00  ·  load: learning  ·  mem: available  ·  disk: still shipping
```
Styled in the existing session-uptime pattern. Replaces the current two-line echo.

---

## Files to Modify

| File | Change |
|---|---|
| `src/styles/theme.css` | Update `--background`, `--card`, `--muted-foreground`; add noise texture utility |
| `src/app/App.tsx` | Full rewrite of component with all design upgrades above |

---

## Content

### Personal Details
- **Name:** Akram El Asouly
- **Location:** Agadir, Morocco | UTC +01:00
- **Status:** Open to work — IT Support · Junior Sysadmin · Helpdesk (remote / relocate)
- **Email:** AkramElAsouly@proton.me
- **GitHub:** github.com/Vyxus
- **LinkedIn:** linkedin.com/in/akram-el-asouly
- **Tagline:** "uptime: still learning, always shipping"

### About
Self-taught IT professional. Google IT Support Certificate. No formal degree — the labs are the credential. Built two independent environments (on-prem and cloud-native) covering identity, device management, security monitoring, and networking, entirely solo.

### Projects
1. **HelpDeskLab** (`it-support-portfolio`)
   - Multi-VM VirtualBox home lab simulating a small-business/MSP environment
   - Stack: pfSense, Active Directory, DNS/DHCP, GPO, osTicket, Postfix/Dovecot, Azure Arc, Microsoft Sentinel, KQL
   - Highlights: HA DC failover, cascading failure root-cause traced across 6+ causes, live KQL detections
   - Link: github.com/Vyxus/it-support-portfolio

2. **Entra-Intune-Lab**
   - GPO→cloud migration in a live M365 Business Premium tenant
   - Stack: Entra ID, Intune, Conditional Access, Windows Autopilot, SharePoint, PowerShell (Graph), Defender for Business
   - Highlights: Zero-touch Autopilot, MFA from report-only to enforced, honest gap documentation
   - Link: github.com/Vyxus/Entra-Intune-Lab

### Skills (by category)
| Category | Tools |
|---|---|
| Identity & Access | Active Directory, Group Policy, Entra ID, Conditional Access, MFA |
| Device Management | Intune, Windows Autopilot, compliance/config profiles |
| Cloud & Monitoring | Azure Arc, Microsoft Sentinel, KQL, Microsoft 365 |
| Servers & Networking | Windows Server, DNS, DHCP, Ubuntu/LAMP, pfSense, TCP/IP |
| Support Tools | osTicket, hardware diagnostics, remote troubleshooting |
| Scripting | PowerShell, Microsoft Graph PowerShell |

### Certifications
- Google IT Support Professional Certificate

### Languages
- English (fluent), French (conversational), Arabic (proficient)

---

## Page Sections & Layout

Single scrollable page, narrow max-width (~860px), centered.

1. **Hero** — Prompt-style intro: name as large mono heading with blinking cursor, role/status on next line, location + UTC offset, social link row (GitHub · LinkedIn · Email), tagline at bottom
2. **About** — Terminal block with `$ cat about.txt` header, paragraph of bio text
3. **Skills** — `$ ls skills/` header, then a 2-column grid of skill categories, each as a labeled group of mono chip tags
4. **Projects** — `$ ls projects/` header, two project cards (dark surface, green left border, title + description + stack tags + GitHub link)
5. **Certifications** — `$ cat certifications.txt` header, single cert entry
6. **Contact** — `$ whoami` or `$ contact` header, email + links, closing tagline

---

## Files to Modify

| File | Change |
|---|---|
| `src/styles/fonts.css` | Add Google Fonts import for JetBrains Mono |
| `src/styles/theme.css` | Update color tokens for terminal dark theme |
| `src/app/App.tsx` | Replace placeholder with full portfolio component |

---

## Token Updates (theme.css)

```css
:root {
  --background: #0c0c0c;
  --foreground: #d4d4d4;
  --card: #111111;
  --card-foreground: #d4d4d4;
  --primary: #22c55e;
  --primary-foreground: #0c0c0c;
  --secondary: #1a1a1a;
  --secondary-foreground: #a3a3a3;
  --muted: #161616;
  --muted-foreground: #737373;
  --accent: #166534;
  --accent-foreground: #22c55e;
  --border: rgba(34, 197, 94, 0.15);
  --radius: 0rem;
}
```

---

## Implementation Notes

- Blinking cursor: CSS `@keyframes blink` on a `span` after the name
- Skill chips: `<span>` elements with `border border-primary/30 text-primary px-1 text-xs`
- Project cards: `border-l-2 border-primary bg-card` with hover state `border-primary/100`
- All text `font-mono` (JetBrains Mono)
- Nav: none — single page, all sections visible
- Responsive: at <640px, skills grid collapses to 1 column, hero font shrinks
- Scrollbars hidden with `scrollbar-none` class

---

## Verification

- [ ] Run contrast check: `#8c8c8c` on `#080808` ≥ 4.5:1
- [ ] Hero ambient glow visible but not garish
- [ ] Stats bar numbers count up on load
- [ ] Section numbers display in amber, labels in small-caps
- [ ] Skills show as structured table (not chip soup)
- [ ] Project cards show `~/projects/` path header
- [ ] `prefers-reduced-motion` disables entrance animations
- [ ] All links have visible `focus-visible` outlines
- [ ] Mobile (375px): stats bar wraps cleanly, skills stack to 1 col
- [ ] Footer shows live system-stats style uptime line
