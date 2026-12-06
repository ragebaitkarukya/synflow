"use client"

import { useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { FlowButton } from "@/components/ui/flow-button"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const ZIP = "/synflow-extension.zip"

/** Download plus the four Developer-mode steps, each with a small picture of what you'll see. */
export function Install() {
    const root = useRef<HTMLElement>(null)
    const [copied, setCopied] = useState(false)

    // The Developer-mode switch flips on by itself when its step scrolls in.
    useGSAP(() => {
        ScrollTrigger.create({ trigger: "[data-devmode]", start: "top 75%", once: true, onEnter: () => root.current?.querySelector("[data-devmode]")?.setAttribute("data-on", "") })
    }, { scope: root })

    const copy = async () => {
        try { await navigator.clipboard.writeText("chrome://extensions") } catch {}
        setCopied(true)
        setTimeout(() => setCopied(false), 1600)
    }

    const steps = [
        {
            n: "1", c: "var(--tangerine)", t: "Download and unzip",
            d: "You get a folder called synflow. Keep it somewhere it won't be deleted, like Documents: Chrome loads it from there.",
            ui: <div className="flex items-center gap-3 rounded-xl bg-[#ffffff] p-3 text-[13px]"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--paper)] font-mono text-[12px]">zip</span><span className="font-mono">synflow-extension.zip</span><span className="ml-auto text-[var(--muted)]">86 KB</span></div>,
        },
        {
            n: "2", c: "var(--sun)", t: "Open the extensions page",
            d: "Type this into the address bar. Chrome blocks links to it, so paste it yourself.",
            ui: (
                <button onClick={copy} className="press flex w-full items-center gap-3 rounded-xl bg-[#ffffff] p-3 text-left text-[13px]">
                    <span className="font-mono">chrome://extensions</span>
                    <span className="ml-auto rounded-full bg-[var(--ink)] px-3 py-1 text-[12px] font-medium text-[var(--paper)]">{copied ? "Copied" : "Copy"}</span>
                </button>
            ),
        },
        {
            n: "3", c: "var(--mint)", t: "Turn on Developer mode",
            d: "The switch is in the top-right corner of that page.",
            ui: (
                <div data-devmode className="group flex items-center justify-end gap-3 rounded-xl bg-[#ffffff] p-3 text-[13px]">
                    Developer mode
                    <span className="relative h-5 w-9 rounded-full bg-[#d4d4d8] transition-colors delay-300 duration-300 group-data-[on]:bg-[var(--sun)]">
                        <i className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-[#ffffff] transition-transform delay-300 duration-300 ease-[var(--ease-out)] group-data-[on]:translate-x-4" />
                    </span>
                </div>
            ),
        },
        {
            n: "4", c: "var(--sky)", t: "Load unpacked, then pin it",
            d: "Click Load unpacked, pick the synflow folder, then pin SynFlow from the puzzle-piece menu so it sits next to the address bar.",
            ui: <div className="flex gap-2 rounded-xl bg-[#ffffff] p-3 text-[13px]"><span className="rounded-md border border-[var(--ink)] px-3 py-1.5 font-medium text-[var(--ink)]">Load unpacked</span><span className="rounded-md border border-[var(--line)] px-3 py-1.5 text-[var(--muted)]">Pack extension</span></div>,
        },
    ]

    return (
        <section id="install" ref={root} className="py-24 sm:py-32">
            <div className="wrap">
                <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
                    <div>
                        <p className="mb-4 text-[14px] font-semibold text-[var(--tangerine-deep)]">Install in two minutes</p>
                        <h2 className="max-w-[20ch] text-[clamp(32px,4.4vw,54px)] font-medium leading-[1.04] tracking-[-0.03em]">Download the folder, then load it into Chrome.</h2>
                        <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.65] text-[var(--muted)]">SynFlow isn&apos;t on the Chrome Web Store yet, so you add it the way developers do. It&apos;s the same build, and it works in Edge, Brave and Arc too. Phones can't run extensions, so open this page on your laptop to install it.</p>
                    </div>
                    <FlowButton href={ZIP} download="synflow-extension.zip" variant="solid">Download SynFlow</FlowButton>
                </div>
                <ol className="mt-12 grid gap-4 md:grid-cols-2">
                    {steps.map((s) => (
                        <li key={s.n} className="grid content-start gap-4 rounded-[24px] bg-[var(--paper-2)] p-6">
                            <div className="flex items-center gap-3">
                                <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--ink)] font-mono text-[14px] text-[var(--paper)]" >{s.n}</span>
                                <h3 className="text-[19px] font-medium tracking-[-0.01em]">{s.t}</h3>
                            </div>
                            <p className="text-[15px] leading-[1.6] text-[var(--muted)]">{s.d}</p>
                            {s.ui}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
