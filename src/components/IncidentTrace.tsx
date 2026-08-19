import { SectionLabel } from "./primitives"

/**
 * Incident trace — a concise postmortem, not a system diagram.
 * One thin vertical line carries the six factual stages, grouped into three
 * phases (symptom → investigation → verification). No cards, no fabricated logs.
 */
type Stage = { phase: string; stage: string; note: string; phaseStart: boolean }

const STAGES: Stage[] = [
  {
    phase: "Symptom",
    phaseStart: true,
    stage: "Remote administration / Kerberos",
    note: "After the DC rename, remote management failed — ruled out the obvious Kerberos and WinRM causes first.",
  },
  {
    phase: "Investigation",
    phaseStart: true,
    stage: "Stale DHCP authorization and DNS records",
    note: "Corrected authorization and DNS records still pointing at the old domain-controller identity.",
  },
  {
    phase: "Investigation",
    phaseStart: false,
    stage: "Local CIM/WMI authentication quirk",
    note: "Identified a local CIM/WMI authentication quirk affecting management queries.",
  },
  {
    phase: "Investigation",
    phaseStart: false,
    stage: "Stale Active Directory computer metadata",
    note: "Repaired the AD computer identity so directory metadata matched the renamed controller.",
  },
  {
    phase: "Investigation",
    phaseStart: false,
    stage: "Missing DC02 DNS fallback in DHCP options",
    note: "Restored the DC02 DNS fallback in DHCP options so clients retained resolution.",
  },
  {
    phase: "Investigation",
    phaseStart: false,
    stage: "Incorrect Group Policy scope",
    note: "Corrected which policies applied where, rather than editing settings blindly.",
  },
  {
    phase: "Verification",
    phaseStart: true,
    stage: "Verification",
    note: "Re-tested replication, DHCP leasing, DNS resolution, authentication and policy, then ran a full DC01 outage test to confirm DC02 kept serving core services.",
  },
]

export default function IncidentTrace() {
  return (
    <section id="incident" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16">
        <SectionLabel index="03">Troubleshooting</SectionLabel>

        <div className="mt-6 grid grid-cols-1 gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-[26px] font-bold leading-[1.08] tracking-[-0.01em] text-ink sm:text-[32px]">
              One incident.
              <br />
              Six root causes.
            </h2>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-[1.6] text-muted">
              A single visible failure resolved into several independent causes.
              Each was found by following logs and service behavior in sequence —
              not by applying changes at random.
            </p>
          </div>

          {/* Trace */}
          <ol className="relative lg:col-span-7 lg:pl-2">
            {/* single thin line */}
            <span
              className="absolute left-[5px] top-2 bottom-2 w-px bg-border"
              aria-hidden
            />
            {STAGES.map((s, i) => {
              const isLast = i === STAGES.length - 1
              return (
                <li key={s.stage} className="relative pl-8 pb-6 last:pb-0">
                  {/* Phase marker: filled node begins a phase, hollow node continues it */}
                  <span
                    className={`absolute left-0 top-[7px] h-[11px] w-[11px] rounded-full border-2 border-accent ${
                      s.phaseStart ? "bg-accent" : "bg-bg"
                    }`}
                    aria-hidden
                  />
                  {s.phaseStart && (
                    <p
                      className={`mb-1 font-mono text-[11px] tracking-[0.12em] ${
                        isLast ? "text-accent" : "text-teal"
                      }`}
                    >
                      {s.phase.toUpperCase()}
                    </p>
                  )}
                  <h3 className="text-[16px] font-semibold text-ink">{s.stage}</h3>
                  <p className="mt-1 max-w-[56ch] text-[15px] leading-[1.55] text-muted">
                    {s.note}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
