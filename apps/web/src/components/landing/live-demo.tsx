"use client"

import { useRef, useState } from "react"
import { Bionic, PASSAGE } from "./bionic"

const TINTS = [
    { id: "off", label: "No tint", swatch: "repeating-linear-gradient(45deg,#fff 0 4px,#eee 4px 8px)", wash: "transparent" },
    { id: "peach", label: "Peach", swatch: "#ffd2b0", wash: "rgba(255,180,130,.22)" },
    { id: "mint", label: "Mint", swatch: "#bfeedd", wash: "rgba(120,220,180,.22)" },
    { id: "sky", label: "Sky", swatch: "#c6dcf6", wash: "rgba(140,190,245,.22)" },
] as const

/** A working copy of Focus Mode on a physics paragraph. Every control does what the extension does. */
export function LiveDemo() {
    const [ruler, setRuler] = useState(true)
    const [bionic, setBionic] = useState(true)
    const [type, setType] = useState(false)
    const [tint, setTint] = useState<(typeof TINTS)[number]["id"]>("peach")
    const page = useRef<HTMLDivElement>(null)
    const band = useRef<HTMLDivElement>(null)

    const follow = (clientY: number) => {
        const p = page.current, b = band.current
        if (!p || !b) return
        const r = p.getBoundingClientRect()
        const y = Math.min(Math.max(clientY - r.top, 30), r.height - 30)
        b.style.setProperty("--y", `${y}px`)
    }

    const wash = TINTS.find((t) => t.id === tint)!.wash

    return (
        <div className="overflow-hidden rounded-[20px] border border-[var(--line)] bg-[#fbf9f4] shadow-[0_24px_60px_-36px_rgb(28_27_25/0.45)]">
            <div className="flex items-center gap-2 border-b border-[var(--line)] bg-[var(--paper-2)] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[var(--ink)]/15" />
                <span className="h-3 w-3 rounded-full bg-[var(--ink)]/15" />
                <span className="h-3 w-3 rounded-full bg-[var(--ink)]/15" />
                <span className="ml-3 truncate rounded-full bg-[var(--paper)] px-3 py-1 font-mono text-[12px] text-[var(--muted)]">textbook / physics / ch-10 refraction</span>
                <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-1 text-[12px] font-medium text-white sm:flex">
                    <i className="h-1.5 w-1.5 rounded-full bg-[var(--sun)]" /> Focus on
                </span>
            </div>

            <div
                ref={page}
                onPointerMove={(e) => follow(e.clientY)}
                onPointerDown={(e) => follow(e.clientY)}
                className="relative touch-pan-y px-6 py-7 sm:px-8"
            >
                <h3 className="mb-3 text-[20px] font-semibold tracking-[-0.01em]">10.2 Refraction of light</h3>
                <div className={`grid gap-3 text-[15px] text-[var(--ink-2)] transition-[letter-spacing,word-spacing] duration-300 ${type ? "font-[Verdana,Tahoma,sans-serif] leading-[1.85] tracking-[0.03em] [word-spacing:0.14em]" : "leading-[1.7]"}`}>
                    {PASSAGE.map((p, i) => <p key={i}><Bionic text={p} on={bionic} /></p>)}
                </div>
                <div className="pointer-events-none absolute inset-0 mix-blend-multiply transition-colors duration-500" style={{ background: wash }} />
                <div
                    ref={band}
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${ruler ? "opacity-100" : "opacity-0"}`}
                    style={{ ["--y" as string]: "45%" }}
                >
                    <div className="absolute inset-x-0 top-0 h-[calc(var(--y)-34px)] bg-[rgb(28_27_25/0.22)]" />
                    <div className="absolute inset-x-0 top-[calc(var(--y)-34px)] h-[68px] border-y-2 border-[var(--sun)]" />
                    <div className="absolute inset-x-0 bottom-0 top-[calc(var(--y)+34px)] bg-[rgb(28_27_25/0.22)]" />
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--line)] px-4 py-3">
                <Chip on={ruler} set={setRuler} color="var(--sun)">Ruler</Chip>
                <Chip on={bionic} set={setBionic} color="var(--sun)">Bionic</Chip>
                <Chip on={type} set={setType} color="var(--sun)">Dyslexia text</Chip>
                <div className="ml-auto flex gap-1.5" role="radiogroup" aria-label="Tint">
                    {TINTS.map((t) => (
                        <button key={t.id} role="radio" aria-checked={tint === t.id} aria-label={t.label} onClick={() => setTint(t.id)}
                            className="press h-7 w-7 rounded-full border border-[var(--line)] aria-checked:shadow-[0_0_0_2px_#fff,0_0_0_4px_var(--ink)]"
                            style={{ background: t.swatch }} />
                    ))}
                </div>
            </div>
        </div>
    )
}

function Chip({ on, set, color, children }: { on: boolean; set: (v: boolean) => void; color: string; children: React.ReactNode }) {
    return (
        <button role="switch" aria-checked={on} onClick={() => set(!on)}
            className="press rounded-full border border-[var(--line)] px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200"
            style={{ background: on ? color : "transparent", color: on ? "var(--ink)" : "var(--muted)" }}>
            {children}
        </button>
    )
}
