"use client"

import { createElement, useRef, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

type Props = {
    as?: "h1" | "h2" | "h3" | "p"
    children: ReactNode
    className?: string
    id?: string
    /** "load" plays once on mount (the hero); "scroll" plays once when the text reaches the lower part of the screen. */
    on?: "load" | "scroll"
    delay?: number
}

/** Text that rises line by line out of a mask. Lines are re-split when fonts load or the width changes. */
export function RevealText({ as = "h2", children, className, id, on = "scroll", delay = 0 }: Props) {
    const ref = useRef<HTMLElement>(null)

    useGSAP(() => {
        const el = ref.current
        if (!el) return
        const mm = gsap.matchMedia()

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const split = SplitText.create(el, {
                type: "lines",
                mask: "lines",
                autoSplit: true,
                onSplit(self) {
                    gsap.set(el, { visibility: "visible" })
                    return gsap.from(self.lines, {
                        yPercent: 110,
                        duration: 0.9,
                        ease: "power4.out",
                        stagger: 0.08,
                        delay,
                        scrollTrigger: on === "scroll" ? { trigger: el, start: "top 85%", once: true } : undefined,
                    })
                },
            })
            return () => split.revert()
        })

        mm.add("(prefers-reduced-motion: reduce)", () => {
            gsap.set(el, { visibility: "visible" })
            gsap.from(el, { opacity: 0, duration: 0.4, delay })
        })

        return () => mm.revert()
    }, { scope: ref })

    return createElement(as, { ref, id, className: `split ${className ?? ""}` }, children)
}
