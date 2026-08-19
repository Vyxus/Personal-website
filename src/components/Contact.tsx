import { SectionLabel, MailIcon, DownloadIcon, GitHubIcon, LinkedInIcon, Meta } from "./primitives"
import { RESUME_URL, RESUME_FILENAME } from "../resume"

/**
 * Final hiring CTA — direct, no giant gradient panel.
 * Email is the primary action; resume links to the bundled PDF asset.
 */
export default function Contact() {
  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-14 sm:py-20">
        <SectionLabel index="09">Contact</SectionLabel>

        <div className="mt-8 grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="max-w-[18ch] text-[28px] font-bold leading-[1.08] tracking-[-0.015em] text-ink sm:text-[36px]">
              Need someone who troubleshoots methodically?
            </h2>
            <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.6] text-muted">
              Available for IT Support · Helpdesk · MSP · Junior Systems
              Administration opportunities.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="mailto:akrameiasouly@proton.me"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-2.5 text-[15px] font-semibold text-bg transition-colors duration-150 hover:bg-[#6bb0ff] sm:w-auto"
              >
                <MailIcon className="h-4 w-4" />
                Email Akram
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

          {/* Contact details — editorial list, not a card */}
          <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-14">
            <dl>
              <div className="flex items-baseline justify-between py-3">
                <dt className="text-[14px] text-faint">Location</dt>
                <dd className="text-[15px] text-ink">Agadir, Morocco</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-border py-3">
                <dt className="text-[14px] text-faint">Email</dt>
                <dd className="min-w-0">
                  <a
                    href="mailto:akrameiasouly@proton.me"
                    className="text-ink transition-colors duration-150 hover:text-accent"
                  >
                    <Meta className="text-[14px] text-current [overflow-wrap:anywhere]">akrameiasouly@proton.me</Meta>
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex items-center gap-5">
              <a
                href="https://github.com/Vyxus"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors duration-150 hover:text-ink"
              >
                <GitHubIcon className="h-4 w-4" /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/akram-el-asouly"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors duration-150 hover:text-ink"
              >
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
