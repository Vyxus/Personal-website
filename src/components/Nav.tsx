import { useEffect, useRef, useState } from "react"
import { GitHubIcon, LinkedInIcon, DownloadIcon } from "./primitives"
import { RESUME_URL, RESUME_FILENAME } from "../resume"

/**
 * Quiet, conventional header. Full horizontal nav on desktop; on mobile it
 * collapses to a compact header with a simple accessible menu button.
 * All links point to real, existing sections.
 */
const LINKS: [string, string][] = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  // Close the menu and return focus to the trigger.
  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-6">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="flex items-baseline gap-2 transition-colors duration-150 hover:text-accent"
        >
          <span className="text-[17px] font-bold tracking-tight text-ink">
            Akram El Asouly
          </span>
          <span className="text-[13px] text-faint">IT Support</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[14px] text-muted transition-colors duration-150 hover:text-ink"
            >
              {label}
            </a>
          ))}

          <span className="h-4 w-px bg-border" aria-hidden />

          <a
            href="https://github.com/Vyxus"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted transition-colors duration-150 hover:text-ink"
          >
            <GitHubIcon className="h-[17px] w-[17px]" />
          </a>
          <a
            href="https://linkedin.com/in/akram-el-asouly"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-muted transition-colors duration-150 hover:text-ink"
          >
            <LinkedInIcon className="h-[17px] w-[17px]" />
          </a>

          <a
            href={RESUME_URL}
            download={RESUME_FILENAME}
            className="inline-flex items-center gap-2 rounded-[4px] border border-border px-3 py-1.5 text-[13px] font-medium text-muted transition-colors duration-150 hover:border-ink hover:text-ink"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            Resume
          </a>
        </nav>

        {/* Mobile menu button (>=44px touch target) */}
        <button
          ref={triggerRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex h-11 w-11 items-center justify-center text-ink md:hidden"
        >
          <span className="relative block h-4 w-5" aria-hidden>
            <span
              className={`absolute left-0 block h-[2px] w-5 bg-current transition-transform duration-200 ${
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-[2px] w-5 -translate-y-1/2 bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-[2px] w-5 bg-current transition-transform duration-200 ${
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-border bg-bg md:hidden"
        >
          <ul className="mx-auto max-w-[1200px] px-5 py-2">
            {LINKS.map(([label, href]) => (
              <li key={href} className="border-b border-border last:border-b-0">
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center text-[16px] text-ink transition-colors duration-150 hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mx-auto flex max-w-[1200px] items-center gap-6 px-5 pb-4 pt-1">
            <a
              href="https://github.com/Vyxus"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[44px] items-center gap-2 text-[15px] text-muted transition-colors duration-150 hover:text-ink"
            >
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/akram-el-asouly"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[44px] items-center gap-2 text-[15px] text-muted transition-colors duration-150 hover:text-ink"
            >
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-muted transition-colors duration-150 hover:text-ink"
            >
              <DownloadIcon className="h-4 w-4" /> Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
