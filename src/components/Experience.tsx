import { SectionLabel } from "./primitives"

/**
 * Relevant experience — deliberately shorter than Projects and not corporate.
 * Editorial two-column list: title/context on the left, concise practice on the
 * right, separated by rules. No cards.
 */
const ENTRIES: { title: string; context: string; points: string[] }[] = [
  {
    title: "Independent client-facing project work",
    context: "Self-directed · client communication",
    points: [
      "Interpreted customer feedback and translated requests into actionable changes.",
      "Handled revision cycles, communicated next steps, and kept ownership through completion.",
      "Stayed professional and patient under time pressure.",
    ],
  },
  {
    title: "Independent PC building & technical troubleshooting",
    context: "Self-directed · hardware",
    points: [
      "Built and upgraded custom PCs; diagnosed component compatibility.",
      "Resolved boot, stability and performance issues through hardware diagnostics.",
      "Explained technical issues clearly to non-technical users.",
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16">
        <SectionLabel index="05">Relevant experience</SectionLabel>

        <div className="mt-7 border-t border-border">
          {ENTRIES.map((e) => (
            <div
              key={e.title}
              className="grid grid-cols-1 gap-x-14 gap-y-4 border-b border-border py-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <h3 className="text-[19px] font-semibold leading-snug tracking-tight text-ink">
                  {e.title}
                </h3>
                <p className="mt-2 text-[14px] text-faint">{e.context}</p>
              </div>
              <ul className="space-y-2 lg:col-span-7">
                {e.points.map((p) => (
                  <li
                    key={p}
                    className="relative pl-5 text-[15px] leading-[1.6] text-muted before:absolute before:left-0 before:top-[10px] before:h-[5px] before:w-[5px] before:rounded-full before:bg-border"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
