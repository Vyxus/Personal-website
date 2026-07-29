import { useState, useEffect, useRef, useCallback } from "react";
import { Github, Linkedin, Mail, ExternalLink, Terminal, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const EMAIL = "AkramEIAsouly@proton.me";

// ─── data ────────────────────────────────────────────────────────────────────

const skills = [
  { category: "identity_access/", items: ["Active Directory", "Group Policy", "Entra ID", "Conditional Access", "MFA"] },
  { category: "device_mgmt/", items: ["Intune", "Windows Autopilot", "Compliance Policies", "Config Profiles"] },
  { category: "cloud_monitoring/", items: ["Azure Arc", "Microsoft Sentinel", "KQL", "Microsoft 365", "Defender for Business"] },
  { category: "servers_networking/", items: ["Windows Server", "DNS", "DHCP", "pfSense", "Ubuntu/LAMP", "TCP/IP", "Postfix/Dovecot"] },
  { category: "scripting/", items: ["PowerShell", "Microsoft Graph PowerShell"] },
  { category: "support_tools/", items: ["osTicket", "VirtualBox", "Hardware Diagnostics", "Remote Troubleshooting"] },
];

const projects = [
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
  { value: 2, label: "labs built" },
  { value: 1, label: "cert" },
  { value: 3, label: "languages" },
  { value: 0, label: "formal degrees" },
];

const navLinks = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "projects", href: "#projects" },
  { label: "contact", href: "#contact" },
];

// ─── reactbits: LetterGlitch ──────────────────────────────────────────────────

function LetterGlitch({
  glitchColors = ["#2b4539", "#61dca3", "#61b3dc"],
  glitchSpeed = 50,
  centerVignette = false,
  outerVignette = true,
  smooth = true,
  characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789",
}: {
  glitchColors?: string[];
  glitchSpeed?: number;
  centerVignette?: boolean;
  outerVignette?: boolean;
  smooth?: boolean;
  characters?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const letters = useRef<{ char: string; color: string; targetColor: string; colorProgress: number }[]>([]);
  const grid = useRef({ columns: 0, rows: 0 });
  const context = useRef<CanvasRenderingContext2D | null>(null);
  const lastGlitchTime = useRef(Date.now());

  const lettersAndSymbols = Array.from(characters);
  const fontSize = 16;
  const charWidth = 10;
  const charHeight = 20;

  const getRandomChar = () => lettersAndSymbols[Math.floor(Math.random() * lettersAndSymbols.length)];
  const getRandomColor = () => glitchColors[Math.floor(Math.random() * glitchColors.length)];

  const hexToRgb = (hex: string) => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (_m, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
      : null;
  };

  const interpolateColor = (
    start: { r: number; g: number; b: number },
    end: { r: number; g: number; b: number },
    factor: number
  ) => {
    const result = {
      r: Math.round(start.r + (end.r - start.r) * factor),
      g: Math.round(start.g + (end.g - start.g) * factor),
      b: Math.round(start.b + (end.b - start.b) * factor),
    };
    return `rgb(${result.r}, ${result.g}, ${result.b})`;
  };

  const calculateGrid = (width: number, height: number) => ({
    columns: Math.ceil(width / charWidth),
    rows: Math.ceil(height / charHeight),
  });

  const initializeLetters = (columns: number, rows: number) => {
    grid.current = { columns, rows };
    const totalLetters = columns * rows;
    letters.current = Array.from({ length: totalLetters }, () => ({
      char: getRandomChar(),
      color: getRandomColor(),
      targetColor: getRandomColor(),
      colorProgress: 1,
    }));
  };

  const drawLetters = () => {
    if (!context.current || letters.current.length === 0) return;
    const ctx = context.current;
    const { width, height } = canvasRef.current!.getBoundingClientRect();
    ctx.clearRect(0, 0, width, height);
    ctx.font = `${fontSize}px monospace`;
    ctx.textBaseline = "top";
    letters.current.forEach((letter, index) => {
      const x = (index % grid.current.columns) * charWidth;
      const y = Math.floor(index / grid.current.columns) * charHeight;
      ctx.fillStyle = letter.color;
      ctx.fillText(letter.char, x, y);
    });
  };

  const updateLetters = () => {
    if (!letters.current || letters.current.length === 0) return;
    const updateCount = Math.max(1, Math.floor(letters.current.length * 0.05));
    for (let i = 0; i < updateCount; i++) {
      const index = Math.floor(Math.random() * letters.current.length);
      if (!letters.current[index]) continue;
      letters.current[index].char = getRandomChar();
      letters.current[index].targetColor = getRandomColor();
      if (!smooth) {
        letters.current[index].color = letters.current[index].targetColor;
        letters.current[index].colorProgress = 1;
      } else {
        letters.current[index].colorProgress = 0;
      }
    }
  };

  const handleSmoothTransitions = () => {
    let needsRedraw = false;
    letters.current.forEach((letter) => {
      if (letter.colorProgress < 1) {
        letter.colorProgress += 0.05;
        if (letter.colorProgress > 1) letter.colorProgress = 1;
        const startRgb = hexToRgb(letter.color);
        const endRgb = hexToRgb(letter.targetColor);
        if (startRgb && endRgb) {
          letter.color = interpolateColor(startRgb, endRgb, letter.colorProgress);
          needsRedraw = true;
        }
      }
    });
    if (needsRedraw) drawLetters();
  };

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = parent.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    if (context.current) context.current.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { columns, rows } = calculateGrid(rect.width, rect.height);
    initializeLetters(columns, rows);
    drawLetters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animate = useCallback(() => {
    const now = Date.now();
    if (now - lastGlitchTime.current >= glitchSpeed) {
      updateLetters();
      drawLetters();
      lastGlitchTime.current = now;
    }
    if (smooth) handleSmoothTransitions();
    animationRef.current = requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [glitchSpeed, smooth]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    context.current = canvas.getContext("2d");
    resizeCanvas();
    animate();
    let resizeTimeout: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        cancelAnimationFrame(animationRef.current as number);
        resizeCanvas();
        animate();
      }, 100);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animationRef.current!);
      window.removeEventListener("resize", handleResize);
    };
  }, [animate, resizeCanvas]);

  return (
    <div className="relative w-full h-full bg-black overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full" />
      {outerVignette && (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-[radial-gradient(circle,_rgba(0,0,0,0)_60%,_rgba(0,0,0,1)_100%)]" />
      )}
      {centerVignette && (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-[radial-gradient(circle,_rgba(0,0,0,0.8)_0%,_rgba(0,0,0,0)_60%)]" />
      )}
    </div>
  );
}

// ─── reactbits: ClickSpark ────────────────────────────────────────────────────

interface Spark {
  x: number;
  y: number;
  angle: number;
  startTime: number;
}

function ClickSpark({
  sparkColor = "#fff",
  sparkSize = 10,
  sparkRadius = 15,
  sparkCount = 8,
  duration = 400,
  easing = "ease-out" as "linear" | "ease-in" | "ease-out" | "ease-in-out",
  extraScale = 1.0,
  children,
}: {
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
  easing?: "linear" | "ease-in" | "ease-out" | "ease-in-out";
  extraScale?: number;
  children?: React.ReactNode;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    let resizeTimeout: ReturnType<typeof setTimeout>;
    const resizeCanvas = () => {
      const { width, height } = parent.getBoundingClientRect();
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 100);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(parent);
    resizeCanvas();
    return () => { ro.disconnect(); clearTimeout(resizeTimeout); };
  }, []);

  const easeFunc = useCallback(
    (t: number) => {
      switch (easing) {
        case "linear": return t;
        case "ease-in": return t * t;
        case "ease-in-out": return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        default: return t * (2 - t);
      }
    },
    [easing]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animationId: number;
    const draw = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = timestamp - spark.startTime;
        if (elapsed >= duration) return false;
        const progress = elapsed / duration;
        const eased = easeFunc(progress);
        const distance = eased * sparkRadius * extraScale;
        const lineLength = sparkSize * (1 - eased);
        const x1 = spark.x + distance * Math.cos(spark.angle);
        const y1 = spark.y + distance * Math.sin(spark.angle);
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);
        ctx.strokeStyle = sparkColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        return true;
      });
      animationId = requestAnimationFrame(draw);
    };
    animationId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationId);
  }, [sparkColor, sparkSize, sparkRadius, sparkCount, duration, easeFunc, extraScale]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = performance.now();
    const newSparks: Spark[] = Array.from({ length: sparkCount }, (_, i) => ({
      x, y,
      angle: (2 * Math.PI * i) / sparkCount,
      startTime: now,
    }));
    sparksRef.current.push(...newSparks);
  };

  return (
    <div className="relative w-full" onClick={handleClick}>
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-50" style={{ height: "100%" }} />
      {children}
    </div>
  );
}

// ─── reactbits: SpotlightCard ─────────────────────────────────────────────────

function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(34, 197, 94, 0.07)",
}: {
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
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
        style={{
          opacity,
          background: `radial-gradient(circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
}

// ─── reactbits: DecryptedText ─────────────────────────────────────────────────

function DecryptedText({
  text,
  speed = 40,
  revealDelay = 700,
  skip = false,
}: {
  text: string;
  speed?: number;
  revealDelay?: number;
  skip?: boolean;
}) {
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&*()-_+=/";
  const [displayed, setDisplayed] = useState(skip ? text : Array.from(text).map((c) => (c === " " ? " " : CHARS[0])).join(""));
  const [revealedSet, setRevealedSet] = useState<Set<number>>(new Set());
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const scrambleRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const revealRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frameRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (skip) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [skip]);

  useEffect(() => {
    if (!active || skip) return;
    const revealed = new Set<number>();

    scrambleRef.current = setInterval(() => {
      setDisplayed(
        Array.from(text).map((char, i) =>
          revealed.has(i) || char === " " ? char : CHARS[Math.floor(Math.random() * CHARS.length)]
        ).join("")
      );
    }, speed);

    revealRef.current = setTimeout(() => {
      if (scrambleRef.current) clearInterval(scrambleRef.current);
      let i = 0;
      const revealNext = () => {
        if (i >= text.length) return;
        revealed.add(i);
        setRevealedSet(new Set(revealed));
        i++;
        frameRef.current = setTimeout(revealNext, speed * 1.4);
      };
      revealNext();
    }, revealDelay);

    return () => {
      if (scrambleRef.current) clearInterval(scrambleRef.current);
      if (revealRef.current) clearTimeout(revealRef.current);
      if (frameRef.current) clearTimeout(frameRef.current);
    };
  }, [active, skip, text, speed, revealDelay]);

  // keep displayed in sync once revealed chars are set
  useEffect(() => {
    if (!active || skip) return;
    setDisplayed(
      Array.from(text).map((char, i) =>
        revealedSet.has(i) || char === " " ? char : displayed[i] ?? CHARS[0]
      ).join("")
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealedSet]);

  return <span ref={ref}>{displayed}</span>;
}

// ─── hooks ───────────────────────────────────────────────────────────────────

function useCountUp(target: number, duration = 800, delay = 0, skip = false) {
  const [val, setVal] = useState(skip ? target : 0);
  useEffect(() => {
    if (skip) { setVal(target); return; }
    const t = setTimeout(() => {
      const start = performance.now();
      const frame = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        setVal(Math.round(p * target));
        if (p < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }, delay);
    return () => clearTimeout(t);
  }, [target, duration, delay, skip]);
  return val;
}

// ─── components ──────────────────────────────────────────────────────────────

function BlinkingCursor({ visible = true }: { visible?: boolean }) {
  return visible ? (
    <span
      className="inline-block w-[2px] h-[0.85em] bg-primary align-middle ml-0.5 translate-y-px"
      style={{ animation: "blink 1.1s step-end infinite" }}
    />
  ) : null;
}

function SectionHeader({ number, label, id }: { number: string; label: string; id?: string }) {
  return (
    <div id={id} className="mb-8">
      <div className="flex items-baseline gap-3 mb-3">
        <span className="text-[10px] tracking-[0.25em] font-bold text-accent">{number}</span>
        <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-semibold">{label}</span>
      </div>
      <div className="h-px bg-border w-full" />
    </div>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <span className="inline-block border border-primary/30 text-primary text-[11px] px-1.5 py-0.5 mr-1.5 mb-1.5 hover:border-primary hover:bg-primary/5 transition-all duration-150 cursor-default leading-none">
      {label}
    </span>
  );
}

function StatPill({ value, label, delay, skip }: { value: number; label: string; delay: number; skip: boolean }) {
  const count = useCountUp(value, 600, delay, skip);
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="text-lg font-bold text-foreground tabular-nums">{String(count).padStart(2, "0")}</span>
      <span className="text-[11px] text-muted-foreground">{label}</span>
    </div>
  );
}

function FadeIn({ children, delay = 0, y = 16, skip = false }: { children: React.ReactNode; delay?: number; y?: number; skip?: boolean }) {
  if (skip) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// ─── main ────────────────────────────────────────────────────────────────────

export default function App() {
  const shouldReduce = useReducedMotion() ?? false;
  const [uptime, setUptime] = useState("00:00:00");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      const s = Math.floor((Date.now() - start) / 1000);
      const h = String(Math.floor(s / 3600)).padStart(2, "0");
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      const sec = String(s % 60).padStart(2, "0");
      setUptime(`${h}:${m}:${sec}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { display: none; }
        * { scrollbar-width: none; }
        .hero-glow {
          position: absolute; top: -80px; left: 50%; transform: translateX(-50%);
          width: 700px; height: 320px;
          background: radial-gradient(ellipse at center, rgba(34,197,94,0.07) 0%, transparent 70%);
          pointer-events: none; z-index: 0;
        }
        a:focus-visible, button:focus-visible {
          outline: 1px solid #22c55e;
          outline-offset: 2px;
        }
      `}</style>

      {/* LetterGlitch background */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-40">
        <LetterGlitch
          glitchColors={["#080808", "#0a1a0e", "#22c55e"]}
          glitchSpeed={80}
          outerVignette={true}
          centerVignette={true}
          smooth={true}
        />
      </div>

      <ClickSpark
        sparkColor="#22c55e"
        sparkSize={8}
        sparkRadius={20}
        sparkCount={8}
        duration={500}
        easing="ease-out"
      >
        <div className="min-h-screen bg-background/85 text-foreground font-mono relative">

          {/* ── TOPBAR ── */}
          <div className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
            <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between text-[11px] text-muted-foreground">
              <div className="flex items-center gap-2">
                <Terminal size={11} className="text-primary" />
                <span className="text-primary">akram</span>
                <span>@portfolio</span>
                <span className="text-blue-400 hidden sm:inline">:~</span>
              </div>

              <nav className="hidden sm:flex items-center gap-6">
                {navLinks.map((l) => (
                  <a key={l.label} href={l.href} className="hover:text-primary transition-colors duration-150 min-h-[44px] flex items-center">
                    {l.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-2.5">
                <span className="hidden sm:inline">up {uptime}</span>
                <span className="text-[10px] text-accent border border-accent/40 px-1.5 py-0.5 font-bold tracking-wider">
                  OPEN TO WORK
                </span>
                <button
                  className="sm:hidden p-2 min-h-[44px] min-w-[44px] flex items-center justify-center hover:text-primary transition-colors"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-label="Toggle menu"
                  aria-expanded={menuOpen}
                >
                  <ChevronRight
                    size={13}
                    style={{ transform: menuOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* mobile nav */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="overflow-hidden border-b border-border bg-card sticky top-[41px] z-40 sm:hidden"
              >
                <nav className="flex flex-col px-4 py-1">
                  {navLinks.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 text-[11px] text-muted-foreground hover:text-primary transition-colors py-3 border-b border-border/50 last:border-0 min-h-[44px]"
                    >
                      <span className="text-primary">$</span> {l.label}
                    </a>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>

          <main className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 sm:py-20 relative">

            {/* ── HERO ── */}
            <section className="relative mb-16 sm:mb-20 min-h-[50vh] flex flex-col justify-center">
              <div className="hero-glow" />
              <div className="relative z-10">
                {/* prompt line */}
                {shouldReduce ? (
                  <p className="text-[11px] text-muted-foreground mb-5">
                    <span className="text-primary">guest@portfolio</span>
                    <span className="text-blue-400">:~</span>
                    <span>$ whoami</span>
                  </p>
                ) : (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="text-[11px] text-muted-foreground mb-5"
                  >
                    <span className="text-primary">guest@portfolio</span>
                    <span className="text-blue-400">:~</span>
                    <span>$ whoami</span>
                  </motion.p>
                )}

                {/* name — DecryptedText */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-none tracking-tight mb-5">
                  <DecryptedText text="Akram El Asouly" speed={38} revealDelay={600} skip={shouldReduce} />
                  <BlinkingCursor visible={!shouldReduce} />
                </h1>

                {/* role + location */}
                {shouldReduce ? (
                  <div className="space-y-1.5 mb-8">
                    <p className="text-sm text-primary">IT Support · Junior Sysadmin · Helpdesk</p>
                    <p className="text-[11px] text-muted-foreground">Agadir, Morocco · UTC +01:00 · remote / willing to relocate</p>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 1.5 }}
                    className="space-y-1.5 mb-8"
                  >
                    <p className="text-sm text-primary">IT Support · Junior Sysadmin · Helpdesk</p>
                    <p className="text-[11px] text-muted-foreground">Agadir, Morocco · UTC +01:00 · remote / willing to relocate</p>
                  </motion.div>
                )}

                {/* links */}
                {shouldReduce ? (
                  <div className="flex flex-wrap gap-x-5 gap-y-2 mb-10">
                    {[
                      { href: "https://github.com/Vyxus", icon: <Github size={12} />, label: "github.com/Vyxus", ext: true },
                      { href: "https://linkedin.com/in/akram-el-asouly", icon: <Linkedin size={12} />, label: "linkedin.com/in/akram-el-asouly", ext: true },
                      { href: `mailto:${EMAIL}`, icon: <Mail size={12} />, label: EMAIL, ext: false },
                    ].map((l) => (
                      <a key={l.label} href={l.href} target={l.ext ? "_blank" : undefined} rel={l.ext ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-primary transition-colors duration-150 min-h-[44px]">
                        {l.icon}<span className="truncate max-w-[200px] sm:max-w-none">{l.label}</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 2.0 }}
                    className="flex flex-wrap gap-x-5 gap-y-2 mb-10"
                  >
                    {[
                      { href: "https://github.com/Vyxus", icon: <Github size={12} />, label: "github.com/Vyxus", ext: true },
                      { href: "https://linkedin.com/in/akram-el-asouly", icon: <Linkedin size={12} />, label: "linkedin.com/in/akram-el-asouly", ext: true },
                      { href: `mailto:${EMAIL}`, icon: <Mail size={12} />, label: EMAIL, ext: false },
                    ].map((l) => (
                      <a key={l.label} href={l.href} target={l.ext ? "_blank" : undefined} rel={l.ext ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-primary transition-colors duration-150 min-h-[44px]">
                        {l.icon}<span className="truncate max-w-[200px] sm:max-w-none">{l.label}</span>
                      </a>
                    ))}
                  </motion.div>
                )}

                {/* tagline */}
                {shouldReduce ? (
                  <p className="text-[11px] text-muted-foreground border-l-2 border-accent/50 pl-3 italic">
                    # uptime: still learning, always shipping
                  </p>
                ) : (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 2.4 }}
                    className="text-[11px] text-muted-foreground border-l-2 border-accent/50 pl-3 italic"
                  >
                    # uptime: still learning, always shipping
                  </motion.p>
                )}
              </div>
            </section>

            {/* ── STATS BAR ── */}
            <FadeIn skip={shouldReduce} delay={0}>
              <div className="border border-border bg-card px-4 sm:px-6 py-4 mb-16 sm:mb-20">
                <div className="flex flex-wrap gap-x-8 gap-y-4 items-center">
                  {stats.map((s, i) => (
                    <StatPill key={s.label} value={s.value} label={s.label} delay={i * 120} skip={shouldReduce} />
                  ))}
                  <div className="ml-auto hidden sm:block">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground/50">self-taught</span>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* ── ABOUT ── */}
            <FadeIn skip={shouldReduce} delay={0.05}>
              <section id="about" className="mb-16 sm:mb-20">
                <SectionHeader number="01" label="About" id="about" />
                <div className="text-[11px] text-muted-foreground mb-4 font-mono">
                  <span className="text-primary">$</span> cat about.txt
                </div>
                <div className="bg-card border border-border p-4 sm:p-6 text-sm leading-[1.75] text-foreground/85">
                  <p className="mb-4">
                    Self-taught IT professional holding a{" "}
                    <span className="text-primary">Google IT Support Professional Certificate</span>. No formal
                    degree. The labs are the credential.
                  </p>
                  <p className="mb-4">
                    Built two independent environments from scratch. One on-premises, one cloud-native.
                    Covering identity, device management, security monitoring, and networking, entirely solo.
                    The approach is systematic: read the logs, trace to root cause, document what broke and why.
                  </p>
                  <p>
                    Currently seeking a role in IT Support, Junior Sysadmin, or Helpdesk. Open to remote
                    positions or relocation.
                  </p>
                </div>
              </section>
            </FadeIn>

            {/* ── SKILLS ── */}
            <FadeIn skip={shouldReduce} delay={0.05}>
              <section id="skills" className="mb-16 sm:mb-20">
                <SectionHeader number="02" label="Skills" />
                <div className="text-[11px] text-muted-foreground mb-5 font-mono">
                  <span className="text-primary">$</span> ls -la skills/
                </div>
                <div className="bg-card border border-border divide-y divide-border">
                  {skills.map((group, gi) => (
                    <motion.div
                      key={group.category}
                      initial={shouldReduce ? false : { opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: gi * 0.06 }}
                      className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 px-4 sm:px-5 py-3.5"
                    >
                      <div className="shrink-0 sm:w-44 flex items-start gap-1.5 pt-0.5">
                        <span className="text-blue-400/60 text-[10px]">drwxr-x</span>
                        <span className="text-[11px] text-muted-foreground/80">{group.category}</span>
                      </div>
                      <div className="flex flex-wrap pt-0.5">
                        {group.items.map((item) => (
                          <Chip key={item} label={item} />
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </FadeIn>

            {/* ── PROJECTS ── */}
            <FadeIn skip={shouldReduce} delay={0.05}>
              <section id="projects" className="mb-16 sm:mb-20">
                <SectionHeader number="03" label="Projects" />
                <div className="text-[11px] text-muted-foreground mb-5 font-mono">
                  <span className="text-primary">$</span> ls -la projects/
                </div>
                <div className="space-y-4">
                  {projects.map((project, pi) => (
                    <motion.div
                      key={project.name}
                      initial={shouldReduce ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: pi * 0.1 }}
                      whileHover={shouldReduce ? {} : { x: 4 }}
                    >
                      <SpotlightCard
                        spotlightColor="rgba(34, 197, 94, 0.07)"
                        className="bg-card border border-border border-l-2 border-l-primary/30 hover:border-l-primary group transition-colors duration-200"
                      >
                        {/* path header */}
                        <div className="px-4 sm:px-5 pt-4 pb-2 border-b border-border/50 flex items-center justify-between gap-3">
                          <span className="text-[11px] text-blue-400/70 truncate">{project.path}</span>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-primary transition-colors shrink-0 min-h-[44px] py-1"
                          >
                            <Github size={11} />
                            <span className="hidden sm:inline">{project.repo}</span>
                            <ExternalLink size={10} />
                          </a>
                        </div>

                        <div className="px-4 sm:px-5 py-4">
                          <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors duration-150 mb-3">
                            {project.name}
                          </h3>
                          <p className="text-sm leading-[1.7] text-foreground/80 mb-4">{project.description}</p>

                          <div className="mb-4 space-y-1.5">
                            {project.highlights.map((h) => (
                              <p key={h} className="text-[11px] text-muted-foreground flex items-start gap-2">
                                <span className="text-primary shrink-0 mt-px">→</span>
                                <span>{h}</span>
                              </p>
                            ))}
                          </div>

                          <div className="flex flex-wrap">
                            {project.stack.map((tag) => (
                              <Chip key={tag} label={tag} />
                            ))}
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </div>
              </section>
            </FadeIn>

            {/* ── CERTIFICATIONS ── */}
            <FadeIn skip={shouldReduce} delay={0.05}>
              <section className="mb-16 sm:mb-20">
                <SectionHeader number="04" label="Certifications" />
                <div className="text-[11px] text-muted-foreground mb-5 font-mono">
                  <span className="text-primary">$</span> cat certifications.txt
                </div>
                <div className="bg-card border border-border px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-1">
                      Google IT Support Professional Certificate
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      Networking · Windows/Linux OS · Sysadmin · Troubleshooting · Customer Service
                    </p>
                  </div>
                  <span className="text-[10px] tracking-wider text-primary border border-primary/30 px-2 py-1 shrink-0 w-fit font-bold">
                    VERIFIED
                  </span>
                </div>
              </section>
            </FadeIn>

            {/* ── LANGUAGES ── */}
            <FadeIn skip={shouldReduce} delay={0.05}>
              <section className="mb-16 sm:mb-20">
                <SectionHeader number="05" label="Languages" />
                <div className="text-[11px] text-muted-foreground mb-5 font-mono">
                  <span className="text-primary">$</span> cat languages.txt
                </div>
                <div className="bg-card border border-border divide-y divide-border">
                  {[
                    { lang: "English", level: "fluent", pct: 95 },
                    { lang: "French", level: "conversational", pct: 65 },
                    { lang: "Arabic", level: "proficient", pct: 85 },
                  ].map(({ lang, level, pct }, i) => (
                    <div key={lang} className="flex items-center gap-4 px-4 sm:px-5 py-3.5">
                      <span className="text-sm text-foreground w-20 shrink-0">{lang}</span>
                      <span className="text-[11px] text-muted-foreground w-28 shrink-0">{level}</span>
                      <div className="flex-1 h-px bg-muted relative overflow-hidden">
                        <motion.div
                          className="absolute top-0 left-0 h-full bg-primary/50"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: shouldReduce ? 0 : 0.9, delay: shouldReduce ? 0 : i * 0.1, ease: "easeOut" }}
                        />
                      </div>
                      <span className="text-[11px] text-muted-foreground w-8 text-right">{pct}%</span>
                    </div>
                  ))}
                </div>
              </section>
            </FadeIn>

            {/* ── CONTACT ── */}
            <FadeIn skip={shouldReduce} delay={0.05}>
              <section id="contact" className="mb-16 sm:mb-20">
                <SectionHeader number="06" label="Contact" />
                <div className="text-[11px] text-muted-foreground mb-5 font-mono">
                  <span className="text-primary">$</span> contact --list
                </div>
                <div className="bg-card border border-border px-4 sm:px-5 py-4">
                  <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground/50 mb-4">
                    # available contact methods
                  </p>
                  <div className="space-y-1">
                    {[
                      { href: `mailto:${EMAIL}`, icon: <Mail size={13} />, label: EMAIL },
                      { href: "https://github.com/Vyxus", icon: <Github size={13} />, label: "github.com/Vyxus" },
                      { href: "https://linkedin.com/in/akram-el-asouly", icon: <Linkedin size={13} />, label: "linkedin.com/in/akram-el-asouly" },
                    ].map((item, i) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        initial={shouldReduce ? false : { opacity: 0, x: -6 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.28, delay: i * 0.07 }}
                        whileHover={shouldReduce ? {} : { x: 5 }}
                        className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors duration-150 group min-h-[44px] py-1"
                      >
                        <span className="text-primary/50 group-hover:text-primary transition-colors shrink-0">{item.icon}</span>
                        <span className="break-all sm:break-normal">{item.label}</span>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </section>
            </FadeIn>

            {/* ── FOOTER ── */}
            <motion.footer
              initial={shouldReduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-t border-border pt-8 text-[11px] text-muted-foreground"
            >
              <div className="flex flex-wrap gap-x-6 gap-y-1 justify-center sm:justify-between items-center">
                <div className="flex flex-wrap gap-x-4 gap-y-1 items-center">
                  <span><span className="text-muted-foreground/40">sys</span> · uptime <span className="text-foreground/60 tabular-nums">{uptime}</span></span>
                  <span><span className="text-muted-foreground/40">load</span> · <span className="text-accent">learning</span></span>
                  <span><span className="text-muted-foreground/40">mem</span> · available</span>
                  <span><span className="text-muted-foreground/40">disk</span> · still shipping</span>
                </div>
                <span className="text-muted-foreground/30">akram@portfolio:~</span>
              </div>
            </motion.footer>

          </main>
        </div>
      </ClickSpark>
    </>
  );
}
