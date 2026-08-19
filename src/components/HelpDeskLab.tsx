import { SectionLabel, Rule, Meta, ExternalIcon } from "./primitives"
import EvidenceImage from "./EvidenceImage"
import killDc01Test from "../assets/evidence/kill-dc01-test.png"
import dhcpFailover from "../assets/evidence/dhcp-failover-configuration.png"
import replicationClean from "../assets/evidence/replication-status-clean.png"

/**
 * HelpDeskLab — the visual centerpiece. A genuine technical case study,
 * not a project card, and not one giant container: it sits on the main page
 * background, with an elevated surface used only for the evidence frame.
 * Copy is concise and verb-led; the repository holds the full documentation.
 */

const CASE_STUDY: { label: string; body: string }[] = [
  {
    label: "Context",
    body: "Built a small-business / MSP environment to practice infrastructure support end to end.",
  },
  {
    label: "Environment",
    body: "Configured multiple Windows Servers for Active Directory, DNS and DHCP, with clients under Group Policy.",
  },
  {
    label: "Problem",
    body: "Renaming the primary domain controller mid-project left several hidden dependencies pointing at the old identity, producing a chain of failures across remote administration, DHCP, DNS, Active Directory metadata and Group Policy.",
  },
  {
    label: "Investigation",
    body: "Worked through each symptom independently: ruled out obvious Kerberos and WinRM causes, corrected stale DNS and DHCP authorization records, repaired the AD computer identity, identified a local CIM/WMI authentication quirk, fixed DNS failover settings and corrected GPO scope.",
  },
  {
    label: "Resolution",
    body: "Re-tested replication, DHCP leasing, DNS resolution, domain authentication and policy behavior, then performed a full DC01 outage test to verify that DC02 continued providing core services.",
  },
]

const EVIDENCE: { value: string; label: string }[] = [
  { value: "2", label: "Active Directory domain controllers" },
  { value: "50/50", label: "DHCP failover" },
  { value: "6+", label: "independent root causes diagnosed" },
  { value: "3", label: "Windows servers connected through Azure Arc" },
  { value: "2", label: "working KQL detections" },
]

const INVENTORY: { group: string; items: string }[] = [
  { group: "Identity", items: "Active Directory · GPO" },
  { group: "Network", items: "DNS · DHCP · pfSense" },
  { group: "Support", items: "osTicket · file / print" },
  { group: "Cloud", items: "Azure Arc · Sentinel · KQL" },
]

export default function HelpDeskLab() {
  return (
    <section id="work" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16">
        <SectionLabel index="02">Selected work</SectionLabel>

        {/* Title block */}
        <div className="mt-6 max-w-[64ch]">
          <p className="font-mono text-[13px] tracking-[0.02em] text-teal">
            Self-directed MSP / small-business simulation
          </p>
          <h2 className="mt-2 text-[26px] font-bold leading-[1.1] tracking-[-0.01em] text-ink sm:text-[32px]">
            Multi-Server IT Infrastructure &amp; Helpdesk Lab
          </h2>
          <a
            href="https://github.com/Vyxus/it-support-portfolio"
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center gap-2 text-muted transition-colors duration-150 hover:text-accent"
          >
            <Meta className="break-all text-current">github.com/Vyxus/it-support-portfolio</Meta>
            <ExternalIcon className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        {/* Evidence frame + case study */}
        <div className="mt-10 grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-12">
          {/* Real screenshot evidence — primary shot, then two supporting shots */}
          <div className="lg:col-span-7">
            <EvidenceImage
              priority
              src={killDc01Test}
              alt="Windows PowerShell on the CLIENT02 virtual machine running ipconfig /release then /renew after DC01 was powered off. The client still receives a lease — IPv4 192.168.50.151, DNS suffix helpdesklab.local — confirming DC02 and DHCP failover kept core services online."
              caption={
                <>
                  The kill DC01 test — with the primary domain controller powered
                  off, CLIENT02 still leases an address from DC02 (192.168.50.151,
                  helpdesklab.local).
                </>
              }
            />

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <EvidenceImage
                src={dhcpFailover}
                alt="Windows Server DHCP console showing the configured DHCP failover relationship between the two domain controllers in load-balance mode."
                caption={<>DHCP failover configured across both controllers.</>}
              />
              <EvidenceImage
                src={replicationClean}
                alt="Active Directory replication status output reporting no errors between the domain controllers after the rename was resolved."
                caption={<>Replication status reporting clean.</>}
              />
            </div>

            {/* Evidence ledger — typographic, separated by rules. Not stat cards. */}
            <div className="mt-10">
              <p className="mb-1 text-[13px] font-medium text-muted">Evidence</p>
              <Rule />
              <dl>
                {EVIDENCE.map((e) => (
                  <div
                    key={e.label}
                    className="flex items-baseline gap-6 border-b border-border py-3.5"
                  >
                    <dt className="w-24 shrink-0 text-[30px] font-bold leading-none tracking-tight text-ink tabular-nums">
                      {e.value}
                    </dt>
                    <dd className="text-[15px] leading-snug text-muted">
                      {e.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Case study narrative */}
          <div className="lg:col-span-5">
            <div className="space-y-5">
              {CASE_STUDY.map((s) => (
                <div key={s.label}>
                  <h3 className="text-[13px] font-semibold text-teal">{s.label}</h3>
                  <p className="mt-1 text-[15px] leading-[1.55] text-muted">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Compact technical inventory */}
            <div className="mt-9 border-t border-border pt-7">
              <p className="mb-3.5 text-[13px] font-medium text-muted">
                Technologies
              </p>
              <dl className="space-y-2.5">
                {INVENTORY.map((t) => (
                  <div key={t.group} className="grid grid-cols-[90px_1fr] gap-4">
                    <dt className="text-[14px] text-faint">{t.group}</dt>
                    <dd>
                      <Meta className="text-ink">{t.items}</Meta>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
