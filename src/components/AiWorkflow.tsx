import { SectionLabel } from "./primitives"

/**
 * AI-assisted workflow — deliberately small and secondary to IT skills.
 * A single quiet band, no imagery, no flashy treatment.
 */
const CAPABILITIES = [
  "Research",
  "Documentation",
  "Prompt engineering",
  "Troubleshooting assistance",
  "Workflow acceleration",
  "Independent verification",
]

export default function AiWorkflow() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid grid-cols-1 gap-x-14 gap-y-4 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="08">AI-assisted workflow</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <p className="max-w-[70ch] text-[16px] leading-[1.6] text-muted">
              Uses ChatGPT, GitHub Copilot and OpenAI Codex to accelerate
              technical research, troubleshooting and documentation — while
              independently validating outputs before acting on them.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] text-faint">
              {CAPABILITIES.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
