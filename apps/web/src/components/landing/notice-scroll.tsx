"use client"

import { useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { Bionic, PASSAGE } from "./bionic"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const TABS = ["Refraction notes", "YouTube", "Mock test 4", "WhatsApp", "Instagram", "Formula sheet"]
const STEPS = [
    { n: "01", t: "You start hopping tabs", d: "Three tab changes inside a few seconds each add to the fatigue score.", c: "var(--sun)" },
    { n: "02", t: "Scrolling turns jumpy", d: "Up, down, up again without stopping to read. That counts too.", c: "var(--sun)" },
    { n: "03", t: "Focus Mode steps in", d: "Past your threshold, the page calms: a ruler, bionic text and a soft tint. Calm reading brings the score back down.", c: "var(--sun)" },
]
const THRESHOLD = 60

/**
 * Pinned for three screens. Scroll drives one value p from 0 to 1:
 * tabs flicker (0-0.35), the page jitters (0.3-0.55), the score crosses 60 and Focus Mode
 * fades in (0.55-0.7), then the ruler walks down the lines (0.7-1).
 */
export function NoticeScroll() {
    const root = useRef<HTMLElement>(null)

    useGSAP(() => {
        const el = root.current!
        const q = gsap.utils.selector(el)
        const tabs = q("[data-tab]") as HTMLElement[]
        const steps = q("[data-step]") as HTMLElement[]
        const fill = q("[data-fill]")[0] as HTMLElement
        const num = q("[data-num]")[0] as HTMLElement
        const sheet = q("[data-sheet]")[0] as HTMLElement
        const band = q("[data-band]")[0] as HTMLElement
        const pill = q("[data-pill]")[0] as HTMLElement
        const clamp = gsap.utils.clamp(0, 1)
        const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))

        const draw = (p: number) => {
            const hop = seg(p, 0, 0.35)
            const active = hop > 0 && hop < 1 ? Math.floor(hop * 14) % TABS.length : 0
            tabs.forEach((t, i) => t.toggleAttribute("data-on", i === active))
            const jitter = seg(p, 0.3, 0.55)
            const shake = jitter > 0 && jitter < 1 ? Math.sin(jitter * 40) * 14 * (1 - jitter * 0.3) : 0
            sheet.style.transform = `translateY(${shake}px)`
            const score = Math.round(Math.min(hop * 34 + jitter * 34 + 4, 72) * (1 - seg(p, 0.75, 1) * 0.45))
            num.textContent = String(score)
            fill.style.transform = `scaleX(${score / 100})`
            fill.style.background = score >= THRESHOLD ? "var(--sun)" : "var(--ink-2)"
            const focus = seg(p, 0.55, 0.68)
            sheet.toggleAttribute("data-focus", p >= 0.56)
            pill.style.opacity = String(focus)
            pill.style.transform = `translateY(${(1 - focus) * 8}px) scale(${0.96 + focus * 0.04})`
            band.style.opacity = String(seg(p, 0.6, 0.7))
            band.style.top = `${18 + seg(p, 0.68, 1) * 64}%`
            const step = p < 0.3 ? 0 : p < 0.55 ? 1 : 2
            steps.forEach((s, i) => s.toggleAttribute("data-on", i === step))
        }

        const mm = gsap.matchMedia()
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            draw(0)
            ScrollTrigger.create({ trigger: el, start: "top top", end: "+=220%", pin: true, scrub: 0.6, onUpdate: (st) => draw(st.progress) })
        })
        mm.add("(prefers-reduced-motion: reduce)", () => draw(0.7))
    }, { scope: root })

    return (
        <section id="notice" ref={root} className="relative flex min-h-[100dvh] items-center overflow-hidden bg-[var(--paper-2)] py-24">
            <div className="wrap grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <div>
                    <p className="mb-4 text-[14px] font-semibold text-[var(--muted)]">How it notices</p>
                    <h2 className="text-[clamp(32px,4.4vw,54px)] font-medium leading-[1.04] tracking-[-0.03em]">It sees focus slipping before you do.</h2>
                    <ol className="mt-8 grid gap-3">
                        {STEPS.map((s) => (
                            <li key={s.n} data-step className="group rounded-2xl border border-transparent p-4 opacity-45 transition-[opacity,background-color,border-color] duration-300 data-[on]:border-[var(--line)] data-[on]:bg-[#fbf9f4] data-[on]:opacity-100">
                                <div className="flex items-baseline gap-3">
                                    <span className="rounded-full bg-[var(--paper-2)] px-2 py-0.5 font-mono text-[12px] font-medium group-data-[on]:bg-[var(--sun)]">{s.n}</span>
                                    <span className="text-[18px] font-semibold">{s.t}</span>
                                </div>
                                <p className="mt-1.5 pl-[52px] text-[15px] leading-[1.6] text-[var(--muted)]">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="overflow-hidden rounded-[22px] border border-[var(--line)] bg-[#fbf9f4] shadow-[0_24px_60px_-36px_rgb(28_27_25/0.45)]">
                    <div className="flex gap-1 overflow-hidden border-b border-[var(--line)] bg-[var(--paper)] px-3 pt-3">
                        {TABS.map((t) => (
                            <span key={t} data-tab className="shrink-0 truncate rounded-t-lg px-3 py-2 text-[12px] text-[var(--muted)] data-[on]:bg-[#fbf9f4] data-[on]:font-medium data-[on]:text-[var(--ink)] max-sm:max-w-[90px]">{t}</span>
                        ))}
                    </div>
                    <div className="flex items-center gap-3 border-b border-[var(--line)] px-5 py-3">
                        <span className="text-[13px] text-[var(--muted)]">Fatigue</span>
                        <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--paper-2)]">
                            <i data-fill className="absolute inset-0 origin-left rounded-full" style={{ transform: "scaleX(0)" }} />
                            <b className="absolute inset-y-0 w-0.5 bg-[var(--ink)]/50" style={{ left: `${THRESHOLD}%` }} />
                        </div>
                        <span data-num className="w-8 text-right font-mono text-[15px] font-semibold tabular-nums">0</span>
                        <span data-pill className="rounded-full bg-[var(--ink)] px-3 py-1 text-[12px] font-medium text-white opacity-0">Focus on</span>
                    </div>
                    <div className="relative h-[340px] overflow-hidden px-6 py-6 sm:h-[360px]">
                        <div data-sheet className="group/s relative text-[15px] leading-[1.75] text-[var(--ink-2)]">
                            <div className="grid gap-3 transition-[opacity,filter] duration-500 group-data-[focus]/s:opacity-0 group-data-[focus]/s:blur-[4px]">{PASSAGE.map((p, i) => <p key={i}>{p}</p>)}</div>
                            <div className="absolute inset-x-0 top-0 grid gap-3 opacity-0 blur-[4px] transition-[opacity,filter] duration-500 group-data-[focus]/s:opacity-100 group-data-[focus]/s:blur-0">
                                {PASSAGE.map((p, i) => <p key={i}><Bionic text={p} on /></p>)}
                            </div>
                        </div>
                        <div data-band className="pointer-events-none absolute inset-x-0 h-[64px] -translate-y-1/2 border-y-2 border-[var(--sun)] opacity-0 shadow-[0_0_0_999px_rgb(30_27_44/0.28)]" style={{ top: "18%" }}>
                            <div className="absolute inset-0 bg-[rgb(255_180_130/0.18)] mix-blend-multiply" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
