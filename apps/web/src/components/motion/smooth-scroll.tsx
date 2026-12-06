"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/** Lenis drives the scroll, and GSAP's ticker drives Lenis, so ScrollTrigger and the scroll never drift apart. */
export function SmoothScroll() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) })
        lenis.on("scroll", ScrollTrigger.update)
        const raf = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        // In-page anchors scroll through Lenis too.
        const onClick = (e: MouseEvent) => {
            const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
            if (!a || a.getAttribute("href") === "#") return
            const target = document.querySelector(a.getAttribute("href")!)
            if (!target) return
            e.preventDefault()
            lenis.scrollTo(target as HTMLElement, { offset: -80 })
        }
        document.addEventListener("click", onClick)

        return () => {
            document.removeEventListener("click", onClick)
            gsap.ticker.remove(raf)
            lenis.destroy()
        }
    }, [])

    return null
}
