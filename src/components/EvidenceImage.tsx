import { useEffect, useRef, useState } from "react"
import { Meta } from "./primitives"

/**
 * Real screenshot evidence. Displays the image at its natural aspect ratio
 * (never cropped) on an elevated surface, with a restrained click-to-view
 * treatment for reading fine technical detail — a single full-size overlay,
 * not a gallery or carousel.
 */
export default function EvidenceImage({
  src,
  alt,
  caption,
  priority = false,
}: {
  src: string
  alt: string
  caption: React.ReactNode
  priority?: boolean
}) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      <figure>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`View full size: ${alt}`}
          className="group block w-full cursor-zoom-in overflow-hidden rounded-[8px] border border-border bg-elevated"
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            className="block h-auto w-full transition-transform duration-200 group-hover:scale-[1.01]"
          />
        </button>
        <figcaption className="mt-2.5">
          <Meta>{caption}</Meta>
        </figcaption>
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 sm:p-8"
        >
          <img
            src={src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full rounded-[8px] border border-border object-contain"
          />
        </div>
      )}
    </>
  )
}
