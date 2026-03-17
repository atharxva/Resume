# Atharva Jadhav — Terminal Portfolio Spec
> Complete build specification for the AI coding agent

---

## Project Brief

Build a browser-based terminal portfolio for a 3rd-year CS student and full-stack developer. It must look and feel like a real Linux terminal but be intuitive enough that a non-technical recruiter can navigate it.

**Key UX principle: zero dead ends** — every screen must tell the visitor what to do next. The terminal boots, auto-runs a welcome sequence, and always shows a hint bar at the bottom.

---

## MVP Features

### Boot Sequence `[MVP]`
- Fake BIOS-style boot screen with POST text scrolling (OS name: "AtharvaOS v1.0")
- Auto-types a welcome message: name, role, current status ("Open to internships & full-time")
- Ends with: `Type 'help' to get started or press Tab for quick nav`
- Boot takes ~2.5s — fast enough to not be annoying

### Persistent Hint Bar `[MVP]`
- Fixed footer bar showing 4–5 shortcut hints at all times
- Example: `[Tab] quick nav · [↑↓] history · [help] all commands · [clear] reset`
- Solves the "I don't know what to type" problem completely

### Quick Nav Panel (Tab key) `[MVP]`
- Pressing Tab opens a visual overlay with clickable shortcuts
- Buttons: About · Skills · Experience · Projects · Contact · Resume
- Clicking a button runs the command — no typing needed
- Makes it fully accessible to non-technical visitors

### Core Command Set `[MVP]`
- Commands: `whoami`, `skills`, `experience`, `projects`, `contact`, `resume`, `help`, `clear`
- Tab autocomplete for all commands
- Command history with arrow keys
- Fuzzy match: if visitor types "projet" → suggest "projects"

### Themed Output Cards `[MVP]`
- Output is NOT raw plain text — renders styled HTML with ASCII-bordered cards inline
- Projects show: name, tech stack tags, one-liner, and a `[view →]` link
- Skills show as a visual bar chart made of block characters (`████░░`)
- Experience shows as a timeline with Unicode box-drawing characters

### Mobile Friendly `[MVP]`
- On mobile, Tab quick-nav is the PRIMARY interface (typing is secondary)
- Virtual keyboard doesn't cover the output — scroll handled carefully
- Tap-to-copy on commands shown in hint bar

### Visitor XP System `[Nice to have]`
- Subtle XP counter in the prompt: `atharva@portfolio [⚡42xp] $`
- Running commands earns XP — hitting 100 XP unlocks a secret command

### Theme Switcher `[Nice to have]`
- Command: `theme [dracula|nord|gruvbox|matrix]`
- Changes the terminal color scheme live

### Hire Me Flow `[Wow factor]`
- `sudo hire atharva` → triggers a full "onboarding sequence" animation
- Fake progress bars: "Checking availability... Verifying skills... Offer letter generating..."
- Ends with a mailto link and a download resume button

---

## Virtual File System

```
~/atharva-os/
├── about/
│   ├── whoami.md         # name, bio, current year, college
│   └── story.md          # casual narrative about your journey
├── skills/
│   ├── frontend.md       # React, Next.js, HTML/CSS, ShadCN
│   ├── backend.md        # Node.js, Express, Python
│   ├── databases.md      # MySQL, MongoDB, Supabase, PostgreSQL
│   ├── languages.md      # C++, Python, Java, JS, Kotlin
│   └── tools.md          # AWS, Docker, Git, n8n, system design
├── experience/
│   ├── winvesta.md       # SDE intern, Sept–Dec 2025
│   ├── letsupgrade.md    # Software intern, May–Sept 2025
│   └── playbox-tv.md     # Intern, June–Sept 2024
├── projects/
│   ├── trading-app.md
│   ├── script-trimmer.md
│   ├── kindle-extractor.md
│   ├── sight-shop.md
│   └── ai-content-pipeline.md
├── certifications/
│   ├── iit-bombay-java.md
│   └── aws-cloud-practitioner.md
├── contact/
│   ├── email.md          # atharvajadhavlm10@gmail.com
│   ├── linkedin.md       # linkedin.com/in/atharva12
│   └── github.md         # github.com/atharxva
└── resume.pdf            # cat resume.pdf → download link
```

---

## Commands

| Command | Description |
|---|---|
| `help` | Lists all commands with one-line descriptions |
| `whoami` | Renders Atharva's bio card with name, role, college, status |
| `skills` | Shows all skills as ASCII progress bars grouped by category |
| `experience` | Renders a timeline of all 3 internships with bullet points |
| `projects` | Lists all 5 projects as cards with tech stack and links |
| `projects --open <n>` | Opens a specific project's detail view |
| `contact` | Shows email, LinkedIn, GitHub as clickable links |
| `resume` | Shows a download button for the PDF resume |
| `certifications` | Lists IIT Bombay Java + AWS Cloud Practitioner certs |
| `ls / cd / cat` | Navigate the virtual file system like a real terminal |
| `clear` | Clears the terminal output |
| `theme <n>` | Switch color theme: dracula, nord, gruvbox, matrix |
| `banner` | Reprints the ASCII art welcome banner |
| `open <github\|linkedin>` | Opens external link in new tab |
| `sudo hire atharva` | Easter egg — triggers the hire me sequence |
| `history` | Shows visitor's command history this session |

---

## UI Spec

| Property | Value |
|---|---|
| Default theme | Tokyo Night — dark navy bg `#1a1b2e`, purple/blue accent `#7aa2f7`, soft text `#c0caf5` |
| Font | JetBrains Mono or Fira Code (Google Fonts). Size 14px, line-height 1.8 |
| Prompt format | `atharva@portfolio:~$` in green. Current directory in blue. XP shown dimly. |
| Window chrome | macOS-style 3 dots (red/yellow/green) at top. Title bar: "atharva-os — bash". Decorative only. |
| Output rendering | Commands output styled HTML inside the terminal div — NOT raw text. Cards, colored tags render inline. |
| Animations | Typewriter effect on boot only. All other output renders instantly. Cursor blinks. No heavy animations. |
| Tab quick-nav | Semi-transparent overlay with 6 large buttons. Closes on Escape or clicking outside. |
| Hint bar | Fixed bottom strip with 5 hints. Dim styling, never distracting. Updates contextually. |

### Prompt Preview
```
AtharvaOS v1.0 — Full-Stack Developer
────────────────────────────────────
atharva@portfolio:~/projects [⚡ 42xp] $ projects

┌─ Projects ──────────────────────────────┐
│ 01 Script Trimmer  [Python · AWS S3]
│ 02 AI Content Pipeline  [n8n · OpenAI]
│ 03 Sight Shop  [React · Node.js]
└─────────────────────────────────────────┘
  → Type 'projects --open <n>' for details

atharva@portfolio:~/projects [⚡ 42xp] $ █
```

---

## Easter Eggs

| Command | Response |
|---|---|
| `sudo hire atharva` | Fake progress bars: "Verifying skills... Checking availability... Generating offer letter..." → ends with mailto link |
| `rm -rf regrets` | "Permission denied. No regrets found in this directory." |
| `git log --oneline` | Fake witty commit history: "fixed bug", "fixed the fix", "why does this work", "shipped it 🚀" |
| `vim` | Opens a fake vim instance. Visitor is trapped. Only `:q!` exits. Classic. |
| `coffee` | ASCII art coffee cup with text: "Fuel loaded. Productivity: +100%" |
| `matrix` | 5-second Matrix rain animation fills the terminal, then clears back to normal |
| `ping recruiter` | "64 bytes from atharva: icmp_seq=1 ttl=64 time=0.1ms — I respond fast." |
| `ls -la secrets/` | "drwx------ atharva — You don't have permission. Yet." |

---

## Full Agent Prompt

**Stack:** React (Vite) + TypeScript. No terminal libraries — build a custom command parser. Use xterm.js only if custom parser becomes complex. Tailwind for utility classes. Deploy on Vercel.

---

> Copy and paste everything below this line directly into your AI coding agent:

---

Build a browser-based terminal portfolio website for Atharva Jadhav, a 3rd-year CS student and full-stack developer. Stack: React + TypeScript + Tailwind + Vite.

**Core requirement:** The terminal must never leave a visitor confused. Every output must end with a hint about what to type next. A persistent hint bar at the bottom always shows 5 quick commands. Pressing Tab opens a visual quick-nav overlay with clickable buttons for: About, Skills, Experience, Projects, Contact, Resume.

**Boot sequence:** On load, show a fake BIOS POST screen for 1.5s, then typewriter-print a welcome banner with ASCII art of 'ATHARVA' and the tagline 'Full-Stack Developer · Open to Opportunities'.

**Command system:** Build a custom command parser (not xterm.js). Support: `help`, `whoami`, `skills`, `experience`, `projects`, `projects --open [name]`, `contact`, `resume`, `certifications`, `ls`, `cd`, `cat`, `clear`, `theme [dracula/nord/gruvbox/matrix]`, `banner`, `open [github/linkedin]`, `history`, `sudo hire atharva`, and easter egg commands.

**Output format:** All command outputs render as styled HTML inside the terminal div — use ASCII box-drawing characters for cards, colored spans for tech tags, and Unicode for visual hierarchy. Never raw plain text.

**File system:** Implement a virtual file system: `~/about/`, `~/skills/`, `~/experience/`, `~/projects/`, `~/certifications/`, `~/contact/`, `resume.pdf`. `cd` and `cat` must work on these paths.

**Themes:** Default is Tokyo Night. Support 4 themes switchable via `theme` command. Store preference in localStorage.

**XP system:** Each command run earns XP shown in the prompt. At 100 XP, unlock a hidden `secret` command.

**Mobile:** On screens under 768px, the Tab quick-nav overlay is the primary interface. Show a 'tap commands' hint prominently.

**Performance:** No heavy animations except boot typewriter and the Matrix easter egg. All outputs render instantly.

---

## Personal Data (feed this to the agent)

### Bio
- **Name:** Atharva Jadhav
- **Phone:** 8369244148
- **Email:** atharvajadhavlm10@gmail.com
- **LinkedIn:** linkedin.com/in/atharva12
- **GitHub:** github.com/atharxva
- **College:** ITM Skills University — B.Tech Computer Science (2023–2027)
- **Status:** 3rd year, open to internships and full-time opportunities

### Skills
- **Languages:** C++, Python, Java, JavaScript, Kotlin
- **Frontend:** HTML, CSS, JavaScript, React.js, Next.js, ShadCN UI
- **Backend:** Node.js, Express.js, Python
- **Databases:** MySQL, MongoDB, Supabase, PostgreSQL
- **Tools & Concepts:** DSA, System Design, AWS, Docker, Git, GitHub

### Experience

**1. Software Development Intern — Winvesta** (Sept 2025 – Dec 2025)
- Worked on a US stock market investment trading application
- Owned end-to-end user onboarding
- Designed onboarding workflows compliant with US investment regulations
- Built a microservice for efficient email management
- Created a deployment preview system for non-technical stakeholders

**2. Software Intern — LetsUpgrade, Vashi** (May 2025 – Sept 2025)
- Automated content generation pipelines, reducing manual effort by 40%
- Built AI-driven automation workflows using n8n, Python, and APIs
- Developed Script Trimmer — Python tool improving content repurposing efficiency by 80%
- Built internal system to extract short clips from long sessions, reducing editing time by 80%

**3. Intern — Playbox TV, Andheri** (June 2024 – Sept 2024)
- Developed reusable React.js components for CMS
- Improved CMS efficiency and reduced repetitive development work

### Projects

1. **Investment Trading App (US Market)** — Secure, regulation-compliant onboarding for a US-based investment platform
2. **Script Trimmer** — Python automation tool for video/audio trimming; takes YouTube or AWS S3 link as input, creates short clips by topic
3. **Kindle Books Extractor** — Automated e-book text extraction system for personal knowledge management
4. **Sight Shop** — E-commerce platform with product catalog and secure checkout flow
5. **AI Content Automation Pipeline (n8n)** — Automated article scraping, summarization and blog-ready content generation using n8n, Firecrawl, Whisper API, and OpenAI

### Certifications
- Java Programming — IIT Bombay
- AWS Cloud Practitioner
