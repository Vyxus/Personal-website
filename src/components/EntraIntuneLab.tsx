import { SectionLabel, Meta, ExternalIcon, ArrowIcon } from "./primitives"
import EvidenceImage from "./EvidenceImage"
import mfaPrompt from "../assets/evidence/mfa-code-prompt-jsmith-signin.png"
import caPolicy from "../assets/evidence/conditional-access-policy-list-and-details.png"
import deviceCompliant from "../assets/evidence/windows-device-enrolled-compliant.png"
import autopilotProfile from "../assets/evidence/autopilot-device-profile-assigned.png"

/**
 * Entra ID & Intune — second project. Deliberately a different composition from
 * HelpDeskLab: the centerpiece is an on-prem → cloud migration mapping, followed
 * by three verified stories, with the engineering-judgment story pulled out.
 */

const MAPPING: { onPrem: string; cloud: string }[] = [
  { onPrem: "Active Directory OU", cloud: "Entra ID security groups" },
  { onPrem: "Group Policy", cloud: "Intune compliance / configuration profiles" },
  { onPrem: "Traditional domain join", cloud: "Microsoft Entra join" },
  { onPrem: "Mapped department drive", cloud: "SharePoint document library" },
]

const STORIES: { label: string; body: string }[] = [
  {
    label: "Conditional Access",
    body: "Configured an MFA Conditional Access policy. Tested in report-only mode first, then enabled enforcement and verified behavior through real sign-in activity.",
  },
  {
    label: "Autopilot",
    body: "Provisioned a Windows endpoint through Windows Autopilot and verified Entra join, Intune enrollment and device compliance.",
  },
]

export default function EntraIntuneLab() {
  return (
    <section id="entra" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16">
        <SectionLabel index="04">Selected work</SectionLabel>

        <div className="mt-6 max-w-[64ch]">
          <p className="font-mono text-[13px] tracking-[0.02em] text-teal">
            Self-directed Microsoft 365 endpoint-management environment
          </p>
          <h2 className="mt-2 text-[26px] font-bold leading-[1.1] tracking-[-0.01em] text-ink sm:text-[32px]">
            Microsoft Entra ID &amp; Intune Cloud Endpoint Lab
          </h2>
          <a
            href="https://github.com/Vyxus/Entra-Intune-Lab"
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center gap-2 text-muted transition-colors duration-150 hover:text-accent"
          >
            <Meta className="break-all text-current">github.com/Vyxus/Entra-Intune-Lab</Meta>
            <ExternalIcon className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        {/* Migration mapping — the project's visual concept.
            Horizontal on desktop; each pair stacks vertically on mobile. */}
        <div className="mt-10">
          {/* Column labels — desktop only */}
          <div className="hidden grid-cols-[1fr_2rem_1fr] items-baseline gap-x-6 pb-2 md:grid">
            <span className="text-[13px] font-medium text-faint">
              On-prem control
            </span>
            <span aria-hidden />
            <span className="text-[13px] font-medium text-teal">
              Cloud-native equivalent
            </span>
          </div>
          <div className="border-t border-border">
            {MAPPING.map((m) => (
              <div
                key={m.onPrem}
                className="flex flex-col gap-2 border-b border-border py-4 md:grid md:grid-cols-[1fr_2rem_1fr] md:items-center md:gap-x-6"
              >
                <div>
                  <span className="mb-0.5 block text-[12px] font-medium text-faint md:hidden">
                    On-prem
                  </span>
                  <span className="text-[16px] text-muted">{m.onPrem}</span>
                </div>
                <ArrowIcon className="h-4 w-4 rotate-90 text-faint md:rotate-0" />
                <div>
                  <span className="mb-0.5 block text-[12px] font-medium text-teal md:hidden">
                    Cloud
                  </span>
                  <span className="text-[16px] font-medium text-ink">
                    {m.cloud}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stories + engineering judgment */}
        <div className="mt-12 grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {STORIES.map((s) => (
                <div key={s.label}>
                  <h3 className="text-[15px] font-semibold text-ink">{s.label}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-muted">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Engineering judgment — pulled out, one accent border, not a card */}
            <div className="mt-10 border-l-2 border-accent pl-6">
              <p className="text-[20px] font-semibold leading-snug text-ink">
                The requirement didn&rsquo;t fit the lab. So I changed the lab —
                not the requirement.
              </p>
              <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.6] text-muted">
                VirtualBox&rsquo;s TPM behavior prevented realistic Autopilot
                testing. Rather than bypassing the real requirement, moved the
                workload to an Azure Trusted Launch VM with working vTPM support.
              </p>
            </div>
          </div>

          {/* Real screenshot evidence — curated, stacked, click-to-view */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-4">
              <EvidenceImage
                src={mfaPrompt}
                alt="Microsoft sign-in on the USER01 virtual machine prompting jsmith@Elasoulyy.onmicrosoft.com to enter a 6-digit authenticator code, showing the MFA Conditional Access policy being enforced at sign-in."
                caption={
                  <>
                    Conditional Access enforcing MFA at sign-in for jsmith.
                  </>
                }
              />
              <EvidenceImage
                src={caPolicy}
                alt="Microsoft Entra admin center Conditional Access blade showing the policy list and the details of the MFA policy configuration."
                caption={<>Conditional Access policy list and configuration.</>}
              />
              <EvidenceImage
                src={deviceCompliant}
                alt="Microsoft Intune device view showing the Windows endpoint as Entra joined, enrolled and compliant."
                caption={<>Enrolled Windows endpoint reporting compliant in Intune.</>}
              />
              <EvidenceImage
                src={autopilotProfile}
                alt="Windows Autopilot deployment profile in Intune showing the profile assigned to the device group."
                caption={<>Autopilot deployment profile assigned.</>}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
