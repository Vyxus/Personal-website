import { useState, useEffect, useRef } from "react";
import { Github, Linkedin, Mail, ExternalLink, Terminal, Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

// Shown in lowercase so the "i" in "ei" can't be mistaken for an "l"; email addresses ignore case.
const EMAIL = "akrameiasouly@proton.me";
const CV_URL = "/Akram_El_Asouly_CV.pdf";

// ─── data ────────────────────────────────────────────────────────────────────

const skills = [
  { category: "Identity & access", items: ["Active Directory", "Group Policy", "Windows LAPS", "BitLocker", "Entra ID", "Conditional Access", "MFA"] },
  { category: "Device management", items: ["Intune", "Windows Autopilot", "MeshCentral", "FOG Project", "Compliance Policies", "Config Profiles"] },
  { category: "Virtualisation", items: ["Proxmox VE", "KVM", "LXC", "LVM-thin", "VirtualBox"] },
  { category: "Servers & networking", items: ["Windows Server 2025", "DNS", "DHCP", "VLANs", "Multi-WAN", "Cisco IOS", "OPNsense", "pfSense", "Tailscale", "Ubuntu/Debian", "TCP/IP", "Postfix/Dovecot"] },
  { category: "Cloud & monitoring", items: ["Azure Arc", "Microsoft Sentinel", "KQL", "Microsoft 365", "Defender for Business"] },
  { category: "Scripting & dev", items: ["PowerShell", "Microsoft Graph PowerShell", "Node.js", "PostgreSQL", "Chrome Extensions (MV3)", "Vercel"] },
  { category: "Support tools", items: ["osTicket", "GLPI", "Hardware Diagnostics", "Remote Troubleshooting"] },
];

const experience = [
  {
    role: "Systems Administrator",
    company: "H3A Leads",
    place: "Morocco",
    period: "Nov 2026 – present",
    summary: "Designing and building the company's IT infrastructure from scratch for about 70 staff, on refurbished hardware and a tight budget.",
    highlights: [
      "Proxmox VE host running the OPNsense firewall, a Windows Server 2025 domain controller, MeshCentral and FOG as VMs and LXC containers",
      "Zero-trust remote administration through Tailscale: no open inbound ports, approved devices only",
      "New Active Directory forest with Windows LAPS, a least-privilege domain-join account and 7 GPOs rolled out in stages",
      "Network design with a VLAN per ISP line and a multi-WAN plan; restored and upgraded a second-hand Cisco Catalyst 2960-S",
      "Laptop imaging with FOG (UEFI and BIOS network boot, automatic domain join) and remote support with MeshCentral",
      "Built the internal tools the team uses: the helpdesk, ContactFlow (+30% employee productivity) and an equipment tracker",
      "Living documentation and a decision log; employee monitoring designed to comply with Moroccan Law 09-08 (CNDP)",
    ],
    stack: ["Proxmox VE", "OPNsense", "Tailscale", "Windows Server 2025", "Active Directory", "GPO", "LAPS", "Cisco IOS", "FOG", "MeshCentral"],
  },
];

const projects: {
  path: string; name: string; repo?: string; url?: string;
  description: string; highlights: string[]; stack: string[];
}[] = [
  {
    path: "~/work/helpdesk",
    name: "Helpdesk",
    description: "The company's ticketing system, built and deployed for IT and management. The server enforces who can see each ticket, so the visibility rule holds through the API as well as in the browser.",
    highlights: [
      "Assignment, categories, reply threads, search and CSV export",
      "Screenshots kept in private storage and served only after the same visibility check",
      "Account lockout, cross-site request checks and automated tests",
    ],
    stack: ["Node.js", "PostgreSQL", "Neon", "Vercel", "Vercel Blob"],
  },
  {
    path: "~/work/contactflow",
    name: "ContactFlow",
    description: "A contact-lookup web app and Chrome extension that finds a phone number or email for a LinkedIn profile. It raised employee productivity by 30%.",
    highlights: [
      "Manifest V3 extension that fills in the person's name and company from the page",
      "Admin dashboard with account approval, messages, an activity log and Excel exports",
      "Contacts encrypted at rest; moved 1,126 contacts from Redis to Supabase and checked every account's count",
    ],
    stack: ["Node.js", "Chrome Extension", "Supabase", "Upstash Redis", "Vercel"],
  },
  {
    path: "~/work/agent-inventory",
    name: "Agent Inventory",
    description: "A live, shared register of every agent's laptop, peripherals and seat, with a storage area for spare equipment.",
    highlights: [
      "Flags missing equipment and seats given to two agents",
      "Moves equipment between agents and storage without ever losing an item",
      "Finds the exact laptop model through web search, and exports to Excel",
    ],
    stack: ["JavaScript", "Claude Artifacts", "Firecrawl", "SheetJS"],
  },
  {
    path: "~/projects/HelpDeskLab",
    name: "HelpDeskLab",
    repo: "it-support-portfolio",
    url: "https://github.com/Vyxus/it-support-portfolio",
    description: "Multi-VM VirtualBox home lab simulating a 7-service small-business/MSP environment. Emphasis on systematic root-cause diagnosis over clean end-states.",
    highlights: [
      "HA DC failover with DHCP 50/50 split",
      "Cascading failure traced across 6+ independent root causes",
      "Live KQL detections running in Microsoft Sentinel",
    ],
    stack: ["pfSense", "Active Directory", "DNS/DHCP", "GPO", "osTicket", "Azure Arc", "Sentinel", "KQL"],
  },
  {
    path: "~/projects/Entra-Intune-Lab",
    name: "Entra-Intune-Lab",
    repo: "Entra-Intune-Lab",
    url: "https://github.com/Vyxus/Entra-Intune-Lab",
    description: "GPO-to-cloud migration rebuilding on-prem AD/GPO patterns inside a live M365 Business Premium tenant. Honest gap documentation. Not everything ports cleanly.",
    highlights: [
      "Zero-touch Autopilot device enrollment via Trusted Launch Azure VM",
      "MFA progressed from report-only mode to enforced",
      "GPO→Entra/Intune migration table with documented gaps",
    ],
    stack: ["Entra ID", "Intune", "Conditional Access", "Autopilot", "SharePoint", "PowerShell", "Defender"],
  },
];

const stats = [
  { value: 70, label: "staff supported" },
  { value: 7, label: "GPOs" },
  { value: 3, label: "internal apps" },
  { value: 2, label: "labs built" },
  { value: 1, label: "cert" },
];

const navLinks = [
  { label: "about", href: "#about" },
  { label: "experience", href: "#experience" },
  { label: "skills", href: "#skills" },
  { label: "projects", href: "#projects" },
  { label: "contact", href: "#contact" },
];

const languages = [
  { lang: "English", level: "Fluent" },
  { lang: "Arabic", level: "Proficient" },
  { lang: "French", level: "Conversational" },
];

const links = [
  { href: "https://github.com/Vyxus", icon: Github, label: "github.com/Vyxus" },
  { href: "https://linkedin.com/in/akram-el-asouly", icon: Linkedin, label: "linkedin.com/in/akram-el-asouly" },
];

// ─── components ──────────────────────────────────────────────────────────────

function SectionHeader({ label, command }: { label: string; command: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <h2 className="text-lg font-bold text-foreground tracking-tight">{label}</h2>
        <span aria-hidden="true" className="text-xs text-muted-foreground">
          <span className="text-primary">$</span> {command}
        </span>
      </div>
      <div className="h-px bg-border w-full" />
    </div>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <span className="inline-block border border-primary/30 text-primary text-xs px-2 py-1 mr-1.5 mb-1.5 leading-none">
      {label}
    </span>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mb-4 space-y-2">
      {items.map((h) => (
        <li key={h} className="text-sm leading-relaxed text-foreground/80 flex items-start gap-2">
          <span aria-hidden="true" className="text-primary shrink-0">→</span>
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

function Actions() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={`mailto:${EMAIL}`}
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold text-sm px-4 min-h-[44px] hover:bg-primary/90 transition-colors"
      >
        <Mail size={15} aria-hidden="true" /> Email me
      </a>
      <a
        href={CV_URL}
        download
        className="inline-flex items-center gap-2 border border-primary/50 text-primary text-sm px-4 min-h-[44px] hover:border-primary hover:bg-primary/10 transition-colors"
      >
        <Download size={15} aria-hidden="true" /> Download CV (PDF)
      </a>
    </div>
  );
}

// Highlights the nav link of the section in the middle of the screen.
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = navLinks.map((l) => l.href.slice(1));

// ─── main ────────────────────────────────────────────────────────────────────

export default function App() {
  const shouldReduce = useReducedMotion() ?? false;
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const topbar = useRef<HTMLDivElement>(null);

  return (
    <>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
        html { scrollbar-color: rgba(34,197,94,0.35) #080808; scroll-padding-top: 64px; }
        ::selection { background: rgba(34,197,94,0.3); color: #f5f5f5; }
        a:focus-visible, button:focus-visible { outline: 2px solid #22c55e; outline-offset: 2px; }
      `}</style>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:text-primary-foreground focus:px-3 focus:py-2 text-sm"
      >
        Skip to content
      </a>

      <div className="min-h-screen bg-background text-foreground font-mono overflow-x-clip">

        {/* ── TOPBAR ── */}
        <header ref={topbar} className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-1 flex items-center justify-between text-xs text-muted-foreground">
            <a href="#main" className="flex items-center gap-2 min-h-[44px]">
              <Terminal size={13} className="text-primary" aria-hidden="true" />
              <span className="text-primary">akram</span>
              <span>@portfolio</span>
            </a>

            <nav aria-label="Sections" className="hidden sm:flex items-center gap-1">
              {navLinks.map((l) => {
                const current = active === l.href.slice(1);
                return (
                  <a
                    key={l.label}
                    href={l.href}
                    aria-current={current ? "location" : undefined}
                    className={`px-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors duration-150 hover:text-primary ${current ? "text-primary" : ""}`}
                  >
                    {l.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <span className="text-xs text-accent border border-accent/50 px-2 py-1 font-bold tracking-wider">
                OPEN TO WORK
              </span>
              <button
                className="sm:hidden min-h-[44px] min-w-[44px] flex items-center justify-center hover:text-primary transition-colors"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
              >
                {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                id="mobile-nav"
                aria-label="Sections"
                initial={shouldReduce ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border-t border-border bg-card sm:hidden flex flex-col px-4"
              >
                {navLinks.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors border-b border-border/50 last:border-0 min-h-[44px]"
                  >
                    <span className="text-primary" aria-hidden="true">$</span> {l.label}
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="main" className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 sm:py-20">

          {/* ── HERO ── */}
          <section aria-label="Introduction" className="mb-14 sm:mb-16">
            <p className="text-xs text-muted-foreground mb-5" aria-hidden="true">
              <span className="text-primary">guest@portfolio</span>
              <span className="text-blue-400">:~</span>
              <span>$ whoami</span>
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-none tracking-tight mb-5">
              Akram El Asouly
              {!shouldReduce && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.8em] bg-primary align-middle ml-1.5 translate-y-[-2px]"
                  style={{ animation: "blink 1.1s step-end infinite" }}
                />
              )}
            </h1>

            <p className="text-base sm:text-lg text-primary mb-2">Systems Administrator · Network &amp; Infrastructure · IT Support</p>
            <p className="text-sm text-muted-foreground mb-8">Agadir, Morocco · UTC+1 · remote or willing to relocate</p>

            <div className="mb-8">
              <Actions />
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {links.map(({ href, icon: Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors min-h-[44px]">
                  <Icon size={14} aria-hidden="true" /><span>{label}</span>
                </a>
              ))}
              <a href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors min-h-[44px]">
                <Mail size={14} aria-hidden="true" /><span>{EMAIL}</span>
              </a>
            </div>
          </section>

          {/* ── STATS ── */}
          <div className="border border-border bg-card px-4 sm:px-6 py-4 mb-16 sm:mb-20">
            <dl className="flex flex-wrap gap-x-8 gap-y-3 items-baseline">
              {stats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-xl font-bold text-foreground tabular-nums">{s.value}</dd>
                  <span aria-hidden="true" className="text-xs text-muted-foreground">{s.label}</span>
                </div>
              ))}
              <span className="ml-auto hidden sm:block text-xs tracking-[0.15em] uppercase text-muted-foreground">self-taught</span>
            </dl>
          </div>

          {/* ── ABOUT ── */}
          <section id="about" className="mb-16 sm:mb-20">
            <SectionHeader label="About" command="cat about.txt" />
            <div className="bg-card border border-border p-5 sm:p-7 text-base leading-[1.75] text-foreground/85 space-y-4 [&>p]:max-w-[68ch]">
              <p>
                Self-taught systems administrator holding a{" "}
                <span className="text-primary">Google IT Support Professional Certificate</span>. No formal
                degree. The work is the credential.
              </p>
              <p>
                At <span className="text-primary">H3A Leads</span> I designed and am building the company's IT
                from scratch for about 70 staff: virtualisation, firewall, Active Directory, Group Policy,
                laptop imaging and remote support, all on refurbished hardware and a tight budget. I also
                build the internal tools the team uses every day, including the helpdesk.
              </p>
              <p>
                Before that, I built two lab environments from scratch, one on-premises and one cloud-native.
                The approach hasn't changed: read the logs, trace to root cause, and document what broke and why.
              </p>
              <p>Open to systems administration and IT support roles, remote or with relocation.</p>
            </div>
          </section>

          {/* ── EXPERIENCE ── */}
          <section id="experience" className="mb-16 sm:mb-20">
            <SectionHeader label="Experience" command="cat experience.log" />
            <div className="space-y-4">
              {experience.map((job) => (
                <article key={job.company} className="bg-card border border-border">
                  <div className="px-5 pt-4 pb-3 border-b border-border/60 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-base font-bold text-foreground">{job.role}</h3>
                    <span className="text-xs text-muted-foreground tabular-nums">{job.period}</span>
                  </div>
                  <div className="px-5 py-4">
                    <p className="text-sm text-blue-400 mb-3">{job.company} · {job.place}</p>
                    <p className="text-base leading-[1.7] text-foreground/85 mb-4 max-w-[68ch]">{job.summary}</p>
                    <Bullets items={job.highlights} />
                    <div className="flex flex-wrap">{job.stack.map((t) => <Chip key={t} label={t} />)}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ── SKILLS ── */}
          <section id="skills" className="mb-16 sm:mb-20">
            <SectionHeader label="Skills" command="ls skills/" />
            <div className="bg-card border border-border divide-y divide-border">
              {skills.map((group) => (
                <div key={group.category} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 px-5 py-4">
                  <h3 className="shrink-0 sm:w-48 text-sm text-foreground/90 pt-0.5">{group.category}</h3>
                  <div className="flex flex-wrap">{group.items.map((item) => <Chip key={item} label={item} />)}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ── PROJECTS ── */}
          <section id="projects" className="mb-16 sm:mb-20">
            <SectionHeader label="Projects" command="ls projects/" />
            <div className="space-y-4">
              {projects.map((project) => (
                <article key={project.name} className="bg-card border border-border hover:border-primary/40 transition-colors duration-200">
                  <div className="px-5 pt-3 pb-2 border-b border-border/60 flex items-center justify-between gap-3 min-h-[44px]">
                    <span className="text-xs text-blue-400 truncate">{project.path}</span>
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors shrink-0 min-h-[44px] px-1"
                      >
                        <Github size={13} aria-hidden="true" />
                        <span>View code</span>
                        <ExternalLink size={11} aria-hidden="true" />
                        <span className="sr-only">for {project.name} on GitHub (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="text-xs tracking-wider text-muted-foreground border border-border px-2 py-0.5 shrink-0">
                        INTERNAL · PRIVATE
                      </span>
                    )}
                  </div>
                  <div className="px-5 py-4">
                    <h3 className="text-base font-bold text-foreground mb-3">{project.name}</h3>
                    <p className="text-base leading-[1.7] text-foreground/85 mb-4 max-w-[68ch]">{project.description}</p>
                    <Bullets items={project.highlights} />
                    <div className="flex flex-wrap">{project.stack.map((t) => <Chip key={t} label={t} />)}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ── CERTIFICATIONS & LANGUAGES ── */}
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 mb-16 sm:mb-20">
            <section id="certifications">
              <SectionHeader label="Certification" command="cat certs.txt" />
              <div className="bg-card border border-border px-5 py-4">
                <h3 className="text-base font-bold text-foreground mb-1.5">Google IT Support Professional Certificate</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Networking · Windows/Linux OS · Sysadmin · Troubleshooting · Customer Service
                </p>
              </div>
            </section>

            <section id="languages">
              <SectionHeader label="Languages" command="cat languages.txt" />
              <dl className="bg-card border border-border divide-y divide-border">
                {languages.map(({ lang, level }) => (
                  <div key={lang} className="flex items-baseline justify-between gap-4 px-5 py-3">
                    <dt className="text-base text-foreground">{lang}</dt>
                    <dd className="text-sm text-muted-foreground">{level}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* ── CONTACT ── */}
          <section id="contact" className="mb-16 sm:mb-20">
            <SectionHeader label="Contact" command="contact --list" />
            <div className="bg-card border border-primary/40 p-5 sm:p-7">
              <p className="text-lg font-bold text-foreground mb-2">Hiring a systems administrator?</p>
              <p className="text-base text-foreground/80 mb-6 max-w-[60ch]">
                I'm open to systems administration and IT support roles, remote or with relocation.
                Email is the fastest way to reach me.
              </p>
              <div className="mb-6"><Actions /></div>
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors min-h-[44px]">
                  <Mail size={14} className="text-primary" aria-hidden="true" />{EMAIL}
                </a>
                {links.map(({ href, icon: Icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors min-h-[44px]">
                    <Icon size={14} className="text-primary" aria-hidden="true" />{label}
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* ── FOOTER ── */}
          <footer className="border-t border-border pt-8 text-xs text-muted-foreground flex flex-wrap gap-x-6 gap-y-2 justify-between">
            <span>© 2026 Akram El Asouly · Agadir, Morocco</span>
            <span aria-hidden="true"><span className="text-primary">akram@portfolio</span>:~$ exit</span>
          </footer>
        </main>
      </div>
    </>
  );
}
