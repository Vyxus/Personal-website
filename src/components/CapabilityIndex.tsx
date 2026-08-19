import { SectionLabel } from "./primitives"

/**
 * Compact recruiter-scannable capabilities index.
 * Columns + hairline rules, no containers, no metric cards.
 * The first line of each group carries the strongest weight.
 */
const CAPABILITIES: { area: string; primary: string; secondary: string }[] = [
  {
    area: "Microsoft endpoint",
    primary: "Entra ID · Intune · Autopilot",
    secondary: "Conditional Access · MFA",
  },
  {
    area: "Infrastructure",
    primary: "Active Directory · Windows Server",
    secondary: "DNS · DHCP · Group Policy",
  },
  {
    area: "Service desk",
    primary: "Ticketing · Troubleshooting",
    secondary: "Escalation · Documentation",
  },
  {
    area: "Communication",
    primary: "Fluent English · Patient user support",
    secondary: "Arabic proficient",
  },
]

export default function CapabilityIndex() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-12 pt-10 sm:pb-16 sm:pt-14">
      <SectionLabel index="01">Capabilities</SectionLabel>

      <div className="mt-7 grid grid-cols-1 border-t border-border md:grid-cols-2">
        {CAPABILITIES.map((c, i) => (
          <div
            key={c.area}
            className={`border-b border-border py-6 ${
              i % 2 === 0 ? "md:pr-10" : "md:border-l md:border-border md:pl-10"
            }`}
          >
            <h3 className="text-[19px] font-semibold tracking-tight text-ink">
              {c.area}
            </h3>
            <p className="mt-2 text-[15px] leading-snug text-ink/90">
              {c.primary}
            </p>
            <p className="mt-1 text-[14px] leading-snug text-muted">
              {c.secondary}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
