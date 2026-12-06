"use client"

import { useEffect, useRef } from "react"
import { animate, createTimeline, stagger } from "animejs"

/** First visit per session: five lines of text appear, the ruler slides onto the middle one, the others fade back, then the sheet lifts. */
export function Preloader() {
    const root = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = root.current
        if (!el || document.documentElement.dataset.preloaded) return
        const html = document.documentElement
        html.style.overflow = "hidden"
        const done = () => {
            html.style.overflow = ""
            html.dataset.preloaded = "1"
            try { sessionStorage.setItem("synflow-preloaded", "1") } catch {}
        }
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            animate(el, { opacity: [1, 0], duration: 300, delay: 300, onComplete: done })
            return
        }
        const loaded = new Promise<void>((r) => (document.readyState === "complete" ? r() : addEventListener("load", () => r(), { once: true })))
        const tl = createTimeline({ autoplay: true })
        tl.add(el.querySelectorAll("[data-line]"), { scaleX: [0, 1], duration: 500, delay: stagger(70), ease: "outQuart" })
            .add(el.querySelector("[data-band]")!, { opacity: [0, 1], translateY: [-40, 0], duration: 600, ease: "outBack(1.4)" }, "-=150")
            .add(el.querySelectorAll("[data-line]:not([data-keep])"), { opacity: 0.25, duration: 400, ease: "outQuad" }, "-=350")
            .add(el.querySelector("[data-keep]")!, { backgroundColor: ["#ece6d8", "#161513"], duration: 300 }, "<<")
        Promise.all([tl.then(() => {}), loaded]).then(() => {
            animate(el, { translateY: ["0%", "-100%"], duration: 750, ease: "inOutQuart", onComplete: done })
        })
    }, [])

    const widths = [62, 78, 70, 84, 52]
    return (
        <div ref={root} className="preloader fixed inset-0 z-[100] grid place-items-center bg-[var(--night)]" aria-hidden>
            <div className="relative grid w-[min(280px,70vw)] gap-3">
                <div data-band className="absolute inset-x-[-14px] top-[calc(2*(10px+12px)-8px)] h-[26px] rounded-full bg-[var(--sun)] opacity-0" />
                {widths.map((w, i) => (
                    <span key={i} data-line data-keep={i === 2 ? "" : undefined} className="relative block h-[10px] origin-left rounded-full bg-[var(--cream)]" style={{ width: `${w}%` }} />
                ))}
            </div>
        </div>
    )
}
