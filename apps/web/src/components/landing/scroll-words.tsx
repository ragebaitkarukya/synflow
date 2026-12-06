"use client"

import { useEffect, useRef } from "react"
import { createTimeline, onScroll, stagger } from "animejs"

/**
 * A statement read at the pace you scroll: words start faint and come up one after another,
 * and the marked phrase gets the ruler's yellow when the reader reaches it.
 */
export function ScrollWords({ text, marked }: { text: string; marked: string }) {
    const ref = useRef<HTMLParagraphElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const words = el.querySelectorAll("[data-word]")
        const observer = onScroll({ target: el, enter: "bottom-=10% top", leave: "center center", sync: true })
        const ro = new ResizeObserver(() => observer.refresh())
        ro.observe(document.body)
        const tl = createTimeline({ autoplay: observer })
        tl.add(words, { opacity: [0.16, 1], duration: 400, delay: stagger(60), ease: "linear" })
            .add(el.querySelectorAll("[data-mark]"), { "--mark-x": [0, 1], duration: 500, ease: "inOutQuad" }, "-=500")
        return () => {
            ro.disconnect()
            tl.revert()
        }
    }, [])

    const [before, after] = text.split(marked)
    const words = (s: string, key: string) => s.split(" ").filter(Boolean).map((w, i) => <span key={key + i} data-word className="inline-block">{w}&nbsp;</span>)
    return (
        <p ref={ref} className="max-w-[24ch] text-[clamp(32px,4.6vw,64px)] font-medium leading-[1.12] tracking-[-0.03em]">
            {words(before, "b")}
            <span data-mark className="mark" style={{ ["--mark" as string]: "var(--sun)", ["--mark-x" as string]: 0 }}>{words(marked, "m")}</span>
            {words(after, "a")}
        </p>
    )
}
