import { ArrowIcon, DownloadIcon, Meta } from "./primitives"
import { RESUME_URL, RESUME_FILENAME } from "../resume"

/**
 * Recruiter snapshot rows. Each row is an object (label/value/strong/order/border)
 * and is rendered with `profile.map((row) => …)` — not array-tuple destructuring.
 * Desktop order stays Location → English → …; on mobile English is pulled to the
 * top via flex `order`. Border classes keep the visually first row rule-free at
 * each breakpoint.
 */
const profile = [
  {
    label: "English",
    value: "Fluent",
    strong: true,
    order: "order-1 lg:order-2",
    border: "border-t border-border max-lg:border-t-0",
  },
  {
    label: "Location",
    value: "Agadir, Morocco",
    strong: false,
    order: "order-2 lg:order-1",
    border: "border-t border-border lg:border-t-0",
  },
  {
    label: "Certification",
    value: "Google IT Support",
    strong: false,
    order: "order-3",
    border: "border-t border-border",
  },
  {
    label: "Focus",
    value: "Microsoft endpoint + infrastructure",
    strong: false,
    order: "order-4",
    border: "border-t border-border",
  },
]

export default function Hero() {
  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-x-16 gap-y-10 px-6 py-16 lg:grid-cols-12 lg:py-20">
        {/* Candidate */}
        <div className="rb-rise lg:col-span-7">
          <p className="mb-4 text-[14px] font-medium text-accent">
            IT Support · Agadir, Morocco
          </p>

          <h1 className="text-[42px] font-bold leading-[1.02] tracking-[-0.025em] text-ink sm:text-[50px] lg:text-[56px]">
            Akram El Asouly
          </h1>

          <p className="mt-5 max-w-[60ch] text-[18px] leading-snug text-muted lg:text-[19px]">
            IT Support Specialist
            <span className="mx-2 text-faint">·</span>
            Helpdesk Technician
            <span className="mx-2 text-faint">·</span>
            Junior Systems Administrator
          </p>

          <p className="mt-7 max-w-[46ch] text-[22px] font-semibold leading-snug text-ink">
            Calm with users. Methodical with incidents.
          </p>

          <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.65] text-muted">
            Hands-on IT support experience across Windows infrastructure, Active
            Directory, Microsoft 365, Entra ID, Intune, networking and ticketing
            — with a structured troubleshooting approach built around logs,
            service behavior and root-cause analysis.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#work"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-2.5 text-[15px] font-semibold text-bg transition-colors duration-150 hover:bg-[#6bb0ff] sm:w-auto"
            >
              View projects
              <ArrowIcon className="h-4 w-4" />
            </a>

            <a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-border px-5 py-2.5 text-[15px] font-medium text-muted transition-colors duration-150 hover:border-ink hover:text-ink sm:w-auto"
            >
              <DownloadIcon className="h-4 w-4" />
              Download resume
            </a>
          </div>
        </div>

        {/* Recruiter facts */}
        <aside className="rb-rise border-t border-border pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <p className="mb-5 text-[13px] font-medium text-faint">
            Recruiter snapshot
          </p>

          <dl className="flex flex-col">
            {profile.map((row) => (
              <div
                key={row.label}
                className={`grid grid-cols-[110px_1fr] gap-4 py-3.5 ${row.order} ${row.border}`}
              >
                <dt className="text-[14px] text-faint">{row.label}</dt>

                <dd
                  className={`text-[15px] ${
                    row.strong ? "font-semibold text-ink" : "text-ink"
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}

            <div className="order-5 grid grid-cols-[110px_1fr] gap-4 border-t border-border py-3.5">
              <dt className="text-[14px] text-faint">GitHub</dt>

              <dd>
                <a
                  href="https://github.com/Vyxus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-ink transition-colors duration-150 hover:text-accent"
                >
                  <Meta className="text-[14px] text-ink">Vyxus</Meta>
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
