import { SectionLabel } from "./primitives"

/**
 * Technical skills — a structured index, not badge soup. Fast to scan and
 * intentionally quiet: type + rules, no containers.
 */
const GROUPS: { title: string; rows: string[] }[] = [
  {
    title: "IT Support",
    rows: [
      "Incident triage · remote troubleshooting · escalation · documentation",
      "GLPI · osTicket · ServiceNow familiarity",
    ],
  },
  {
    title: "Identity & Endpoint",
    rows: [
      "Active Directory · GPO · Entra ID · Intune",
      "Conditional Access · MFA · Windows Autopilot",
    ],
  },
  {
    title: "Windows & Networking",
    rows: [
      "Windows Server · DNS · DHCP · TCP/IP",
      "NTFS · FSRM · pfSense · NAT",
    ],
  },
  {
    title: "Microsoft Cloud",
    rows: ["Microsoft 365 · Azure Arc · Sentinel · Log Analytics · KQL"],
  },
  {
    title: "Linux & Hardware",
    rows: [
      "Ubuntu · LAMP · Postfix / Dovecot",
      "PC building · diagnostics · compatibility troubleshooting",
    ],
  },
]

export default function TechnicalSkills() {
  return (
    <section id="skills" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16">
        <SectionLabel index="07">Technical skills</SectionLabel>

        <dl className="mt-7 border-t border-border">
          {GROUPS.map((g) => (
            <div
              key={g.title}
              className="grid grid-cols-1 gap-x-10 gap-y-1 border-b border-border py-5 md:grid-cols-[220px_1fr]"
            >
              <dt className="text-[16px] font-semibold tracking-tight text-ink">
                {g.title}
              </dt>
              <dd className="space-y-1">
                {g.rows.map((r) => (
                  <p key={r} className="text-[15px] leading-snug text-muted">
                    {r}
                  </p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
