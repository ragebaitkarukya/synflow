"use client"

import { useEffect, useRef } from "react"
import { createTimeline, onScroll, stagger, svg, utils } from "animejs"

/*
 * The reading lens. One page of text sits inside a ring and stays pinned while you scroll
 * through six chapters. Each chapter switches on one SynFlow tool inside the lens, and the
 * text beside it says who that tool is for. Scroll drives a single anime.js timeline
 * (onScroll sync), so scrolling back plays everything backwards.
 */

const LINES = [
    "Light slows down when",
    "it moves from air into",
    "glass, and it bends",
    "towards the normal. How",
    "much it bends is called",
    "the refractive index.",
]
const RULED = 2 // the line the ruler holds

const CHAPTERS = [
    {
        k: "00", t: "When focus slips, the page gets loud",
        d: "Words drift, lines repeat, and every other tab is one click away. For a lot of people with ADHD or dyslexia, that's what a dense page feels like. Keep scrolling and SynFlow quiets it, one tool at a time.",
        spec: ["fatigue  72 / 100", "tabs     14 changes", "scroll   jumpy", "focus    turning on"],
    },
    {
        k: "01", t: "Reading ruler",
        d: "For when you reach the end of a line and can't find the next one. A band about three lines tall follows your cursor and the rest of the page dims, so your place stays lit.",
        spec: ["ruler    on", "band     3 lines", "dim      32%", "follows  cursor"],
    },
    {
        k: "02", t: "Bionic reading",
        d: "For long paragraphs where words blur together. The first half of every word turns bold, which gives your eye a place to land. Some readers swear by it and some don't, so it's one switch.",
        spec: ["bionic   on", "bold     first half", "skips    code, inputs", "undo     exact"],
    },
    {
        k: "03", t: "Read aloud",
        d: "For when reading is slow or tiring. Your computer's own voice reads from where you are, and each word lights up as it's spoken, so your eyes and ears stay on the same word.",
        spec: ["voice    on device", "speed    0.95×", "start    selection", "keys     alt shift r"],
    },
    {
        k: "04", t: "Soft tint",
        d: "For glare and visual stress. Bright white softens to peach, mint, sage or sky. Many dyslexic readers track lines more easily on a tinted page than on pure white.",
        spec: ["tint     peach", "blend    multiply", "covers   nothing", "options  4"],
    },
    {
        k: "05", t: "Focus bursts and the shield",
        d: "For starting, and for staying started. Pick 10, 12 or 15 minutes. A thin bar empties across every tab, and YouTube or Instagram wait behind a screen until the burst ends.",
        spec: ["burst    12 min", "shield   on", "blocked  youtube.com", "after    look away 1 min"],
    },
]

export function Lens() {
    const root = useRef<HTMLElement>(null)

    useEffect(() => {
        const el = root.current
        if (!el) return
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            el.dataset.reduced = ""
            return
        }
        const $ = (s: string) => [...el.querySelectorAll<HTMLElement>(s)]
        const words = $("[data-w]")
        const bolds = $("[data-b]")
        const lines = $("[data-line]")
        const panels = $("[data-panel]")
        const specs = $("[data-spec]")
        const steps = $("[data-step]")
        const aloud = $(`[data-line="${RULED}"] [data-w], [data-line="${RULED + 1}"] [data-w]`)
        const arcs = svg.createDrawable($("[data-arc]"))

        // chapter 0: the page starts scattered
        utils.set(words, {
            x: () => utils.random(-90, 90), y: () => utils.random(-60, 60),
            rotate: () => utils.random(-18, 18), opacity: () => utils.random(0.25, 0.6),
        })
        utils.set(panels.slice(1), { opacity: 0, y: 16 })
        utils.set(specs.slice(1), { opacity: 0 })

        const observer = onScroll({ target: el, enter: "top top", leave: "bottom bottom", sync: true })
        // images and fonts above change the page height after mount, so re-measure
        const ro = new ResizeObserver(() => observer.refresh())
        ro.observe(document.body)
        const tl = createTimeline({
            defaults: { ease: "inOutQuad" },
            autoplay: observer,
            onUpdate: (self) => {
                const c = Math.min(CHAPTERS.length - 1, Math.floor(self.progress * CHAPTERS.length))
                steps.forEach((s, i) => s.toggleAttribute("data-on", i === c))
            },
        })

        const at = (c: number) => c * 1000
        // the ring draws in and keeps turning the whole way through
        tl.add(arcs, { draw: ["0 0", "0 1"], duration: 700, delay: stagger(60) }, 0)
            .add($("[data-spin]"), { rotate: [0, 160], ease: "linear", duration: 6000 }, 0)
            .add($("[data-spin-back]"), { rotate: [0, -90], ease: "linear", duration: 6000 }, 0)

        // text panels and spec cards change per chapter
        for (let c = 1; c < CHAPTERS.length; c++) {
            tl.add([panels[c - 1], specs[c - 1]], { opacity: 0, y: -12, duration: 220 }, at(c) - 40)
                .add([panels[c], specs[c]], { opacity: [0, 1], y: [16, 0], duration: 300 }, at(c) + 120)
        }

        // 01 ruler: the words settle into lines, the other lines step back, the band draws across
        tl.add(words, { x: 0, y: 0, rotate: 0, opacity: 1, duration: 600, delay: stagger(6) }, at(1))
            .add(lines.filter((_, i) => i !== RULED), { opacity: 0.28, duration: 250 }, at(1) + 550)
            .add($("[data-band]"), { scaleX: [0, 1], duration: 350, ease: "outQuart" }, at(1) + 520)
        // 02 bionic: ruler off, all lines back, first halves bold
            .add($("[data-band]"), { opacity: 0, duration: 200 }, at(2))
            .add(lines.filter((_, i) => i !== RULED), { opacity: 1, duration: 200 }, at(2))
            .add(bolds, { fontWeight: [400, 700], duration: 400, delay: stagger(8) }, at(2) + 150)
        // 03 read aloud: the highlight walks word by word
            .add(aloud, { backgroundColor: ["rgba(242,193,78,0)", "rgba(242,193,78,1)", "rgba(242,193,78,0)"], duration: 260, delay: stagger(85) }, at(3) + 120)
        // 04 tint
            .add($("[data-tint]"), { opacity: [0, 1], duration: 400 }, at(4) + 120)
        // 05 burst: the yellow arc runs down like the timer bar, then the shield comes up
            .add($("[data-timer]"), { strokeDashoffset: [0, 0.92], ease: "linear", duration: 700 }, at(5))
            .add($("[data-page]"), { filter: ["blur(0px)", "blur(5px)"], duration: 250 }, at(5) + 600)
            .add($("[data-shield]"), { opacity: [0, 1], scale: [0.94, 1], duration: 260, ease: "outQuart" }, at(5) + 620)
            .add($("[data-end]"), { opacity: 1, duration: 120 }, at(6) - 120)

        return () => {
            ro.disconnect()
            tl.revert()
        }
    }, [])

    const ticks = Array.from({ length: 72 }, (_, i) => i)
    return (
        <section ref={root} id="tools" className="group/lens relative bg-[var(--night)] text-[var(--cream)] h-[700vh] data-[reduced]:h-auto">
            <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden pt-16 group-data-[reduced]/lens:static group-data-[reduced]/lens:h-auto group-data-[reduced]/lens:py-24">
                <div className="wrap grid w-full items-center gap-8 lg:grid-cols-[1fr_auto_0.8fr] lg:gap-12">
                    {/* chapter text */}
                    <div className="relative order-2 min-h-[230px] lg:order-1 lg:min-h-[300px]">
                        {CHAPTERS.map((c) => (
                            <article key={c.k} data-panel className="absolute inset-x-0 top-0 group-data-[reduced]/lens:static group-data-[reduced]/lens:mb-10">
                                <p className="font-mono text-[13px] text-[var(--cream)]/55">{c.k} / 05</p>
                                <h3 className="mt-3 max-w-[16ch] text-[clamp(28px,3.4vw,44px)] font-medium leading-[1.06] tracking-[-0.025em]">{c.t}</h3>
                                <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.65] text-[var(--cream)]/72">{c.d}</p>
                            </article>
                        ))}
                    </div>

                    {/* the lens */}
                    <div className="relative order-1 mx-auto aspect-square w-[min(84vw,64vh,580px)] lg:order-2">
                        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
                            <g data-spin style={{ transformOrigin: "300px 300px" }}>
                                {ticks.map((i) => (
                                    <line key={i} x1="300" y1="6" x2="300" y2={i % 6 ? 14 : 22} stroke="currentColor" strokeOpacity={i % 6 ? 0.25 : 0.5} strokeWidth="1.5" transform={`rotate(${i * 5} 300 300)`} />
                                ))}
                                <path data-arc d="M300 36 A264 264 0 0 1 564 300" stroke="currentColor" strokeOpacity=".7" strokeWidth="2" />
                                <path data-arc d="M36 300 A264 264 0 0 1 166 72" stroke="currentColor" strokeOpacity=".35" strokeWidth="2" />
                            </g>
                            <g data-spin-back style={{ transformOrigin: "300px 300px" }}>
                                <path data-arc d="M300 552 A252 252 0 0 1 48 300" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="2 6" />
                                <path data-arc d="M498 466 A252 252 0 0 1 380 539" stroke="currentColor" strokeOpacity=".8" strokeWidth="3" />
                            </g>
                            <circle data-timer cx="300" cy="300" r="276" stroke="var(--sun)" strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset="0" transform="rotate(-90 300 300)" />
                            <circle cx="300" cy="300" r="240" stroke="currentColor" strokeOpacity=".18" />
                        </svg>

                        <div className="absolute inset-[11%] overflow-hidden rounded-full bg-[var(--paper)] text-[var(--ink)] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)]">
                            <div data-tint className="pointer-events-none absolute inset-0 bg-[rgb(242_193_78/0.22)] opacity-0 mix-blend-multiply" />
                            <div data-page className="absolute inset-0 grid place-content-center px-[14%]">
                                {LINES.map((l, i) => (
                                    <div key={i} data-line={i} className="relative whitespace-nowrap text-[clamp(14px,2.2vw,21px)] leading-[1.9]">
                                        {i === RULED && <span data-band className="absolute -inset-x-3 inset-y-0.5 -z-0 origin-left scale-x-0 rounded-md border-y-2 border-[var(--sun)] bg-[rgb(242_193_78/0.28)]" />}
                                        <span className="relative">
                                            {l.split(" ").map((w, j) => {
                                                const cut = Math.ceil(w.replace(/[^\p{L}]/gu, "").length / 2)
                                                return (
                                                    <span key={j} data-w className="mr-[0.28em] inline-block rounded-[4px]">
                                                        <b data-b style={{ fontWeight: 400 }}>{w.slice(0, cut)}</b>{w.slice(cut)}
                                                    </span>
                                                )
                                            })}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div data-shield className="absolute inset-0 grid place-items-center opacity-0">
                                <div className="max-w-[70%] rounded-2xl bg-[var(--night)] px-6 py-5 text-center text-[var(--cream)]">
                                    <p className="font-mono text-[12px] text-[var(--sun)]">youtube.com</p>
                                    <p className="mt-1 text-[clamp(16px,2vw,22px)] font-medium leading-[1.2]">7 min left. This site can wait.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* spec card + chapter index */}
                    <div className="order-3 hidden lg:block">
                        <div className="relative h-[124px] rounded-xl border border-[var(--cream)]/12 p-4 font-mono text-[13px] leading-[1.75]">
                            {CHAPTERS.map((c) => (
                                <pre key={c.k} data-spec className="absolute inset-4 text-[var(--cream)]/80">{c.spec.join("\n")}</pre>
                            ))}
                        </div>
                        <ol className="mt-6 grid gap-1 text-[14px]">
                            {CHAPTERS.map((c, i) => (
                                <li key={c.k} data-step data-on={i === 0 ? "" : undefined} className="flex items-center gap-3 text-[var(--cream)]/40 transition-colors duration-200 data-[on]:text-[var(--cream)]">
                                    <i className="h-px w-4 bg-current transition-[width] duration-300 [[data-on]>&]:w-8" />
                                    {c.t}
                                </li>
                            ))}
                        </ol>
                        <p data-end className="mt-8 text-[14px] text-[var(--cream)]/60 opacity-0">All six run on your laptop. Only Simplify, below, needs a key.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
