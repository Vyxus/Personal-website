import type { ReactNode, SVGProps } from "react"

/**
 * Small shared building blocks for the Runbook portfolio.
 * Kept intentionally lean — hierarchy comes from type, spacing and hairline rules,
 * not from containers.
 */

export function SectionLabel({
  index,
  children,
}: {
  index: string
  children: ReactNode
}) {
  // Quiet runbook-style numbering: a small mono index paired with an editorial label.
  return (
    <div className="flex items-baseline gap-2.5">
      <span className="font-mono text-[12px] leading-none text-faint tabular-nums">
        {index}
      </span>
      <span className="text-[13px] font-medium tracking-[0.02em] text-muted">
        {children}
      </span>
    </div>
  )
}

export function Rule({ className = "" }: { className?: string }) {
  return <hr className={`border-0 border-t border-border ${className}`} />
}

/** A quiet monospace metadata token — used only for technical labels. */
export function Meta({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span className={`font-mono text-[13px] text-muted ${className}`}>
      {children}
    </span>
  )
}

/* --- Functional icons only (GitHub, LinkedIn, email, download, external, arrow) --- */

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden {...props}>
      <path d="M13.63 13.63h-2.37V9.9c0-.89-.02-2.03-1.24-2.03-1.24 0-1.43.97-1.43 1.97v3.79H6.22V6h2.28v1.04h.03c.32-.6 1.09-1.24 2.25-1.24 2.41 0 2.85 1.58 2.85 3.64v4.19zM3.56 4.96a1.38 1.38 0 110-2.75 1.38 1.38 0 010 2.75zm1.19 8.67H2.36V6h2.39v7.63zM14.82 0H1.18C.53 0 0 .52 0 1.16v13.68C0 15.48.53 16 1.18 16h13.64c.65 0 1.18-.52 1.18-1.16V1.16C16 .52 15.47 0 14.82 0z" />
    </svg>
  )
}

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden {...props}>
      <rect x="1.5" y="3" width="13" height="10" rx="1" />
      <path d="M2 4l6 4.5L14 4" />
    </svg>
  )
}

export function DownloadIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M8 1.5v8.5M4.5 6.5L8 10l3.5-3.5" />
      <path d="M2 12.5v1a1 1 0 001 1h10a1 1 0 001-1v-1" />
    </svg>
  )
}

export function ExternalIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M6 3H3.5A1.5 1.5 0 002 4.5v8A1.5 1.5 0 003.5 14h8a1.5 1.5 0 001.5-1.5V10" />
      <path d="M9.5 2.5H13.5V6.5M13.5 2.5L7.5 8.5" />
    </svg>
  )
}

export function ArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}
