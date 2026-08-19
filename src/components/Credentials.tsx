import { SectionLabel } from "./primitives"

/**
 * Certification + Languages — compact, two-column, no cards.
 * Fluent English is made easy for international recruiters to spot.
 */
const AREAS = [
  "Troubleshooting",
  "Customer service",
  "Networking",
  "Windows",
  "Linux",
  "System administration",
  "Security fundamentals",
]

const LANGUAGES: { name: string; level: string; strong?: boolean }[] = [
  { name: "English", level: "Fluent", strong: true },
  { name: "Arabic", level: "Proficient" },
  { name: "French", level: "Conversational" },
]

export default function Credentials() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-x-14 gap-y-10 px-6 py-12 sm:py-16 lg:grid-cols-12">
        {/* Certification */}
        <div className="lg:col-span-7">
          <SectionLabel index="06">Certification</SectionLabel>
          <h3 className="mt-6 text-[22px] font-semibold tracking-tight text-ink">
            Google IT Support Professional Certificate
          </h3>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {AREAS.map((a) => (
              <span key={a} className="text-[15px] text-muted">
                {a}
              </span>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-14">
          <p className="text-[13px] font-medium text-muted">Languages</p>
          <dl className="mt-5">
            {LANGUAGES.map((l, i) => (
              <div
                key={l.name}
                className={`flex items-baseline justify-between py-3 ${
                  i > 0 ? "border-t border-border" : ""
                }`}
              >
                <dt
                  className={`text-[16px] ${
                    l.strong ? "font-semibold text-ink" : "text-ink"
                  }`}
                >
                  {l.name}
                </dt>
                <dd
                  className={`text-[15px] ${
                    l.strong ? "font-semibold text-accent" : "text-muted"
                  }`}
                >
                  {l.level}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
