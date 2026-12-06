"use client"

import { useRef, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** A highlighter swipe behind the words a reader should land on first. It draws once, left to right, when it scrolls in. */
export function Mark({ children, color = "var(--sun)", delay = 0, on = "scroll" }: { children: ReactNode; color?: string; delay?: number; on?: "load" | "scroll" }) {
    const ref = useRef<HTMLSpanElement>(null)
    useGSAP(() => {
        const el = ref.current!
        gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(el, { "--mark-x": 0 }, {
                "--mark-x": 1, duration: 0.7, ease: "power3.inOut", delay,
                scrollTrigger: on === "scroll" ? { trigger: el, start: "top 80%", once: true } : undefined,
            })
        })
    }, { scope: ref })
    return <span ref={ref} className="mark" style={{ ["--mark" as string]: color }}>{children}</span>
}
