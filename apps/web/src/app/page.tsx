import { LiveDemo } from "@/components/landing/live-demo"
import { NoticeScroll } from "@/components/landing/notice-scroll"
import { Lens } from "@/components/landing/lens"
import { ScrollWords } from "@/components/landing/scroll-words"
import { HairlineFigure } from "@/components/landing/hairline-figure"
import { Install, ZIP } from "@/components/landing/install"
import { RevealText } from "@/components/motion/reveal-text"
import { Mark } from "@/components/motion/mark"
import { FlowButton } from "@/components/ui/flow-button"
import { Check } from "lucide-react"

const FREE = [
    "Fatigue score and automatic Focus Mode",
    "Reading ruler, bionic reading, dyslexia-friendly text",
    "Read aloud with word highlighting, on device",
    "Four soft tints",
    "Micro-bursts and the distraction shield",
    "Simplify with your own API key",
    "Keyboard shortcuts and today's stats",
]

const PRO = [
    { t: "AI study companion", d: "Paste a chapter or open a PDF and it builds a 25-minute plan, asks you questions as you go, and shortens the plan when your fatigue climbs." },
    { t: "Parent and teacher digest", d: "A weekly email with focus minutes and finished bursts, shared only if the student turns it on. Never pages, sites or text." },
    { t: "Pick up where you left off", d: "Come back to a tab after a break and get one line on where you were and what came next." },
    { t: "Focus replay", d: "A timeline of each study session that shows when attention dipped and which tool brought it back." },
    { t: "Eye-guided ruler", d: "The ruler follows your eyes through the webcam, processed on the laptop and never recorded." },
    { t: "Quiet study rooms", d: "Study alongside friends with no camera and no chat: just who is in a burst and how long is left." },
    { t: "Offline Simplify", d: "A small model that runs in the browser, so Simplify works with no key and no internet." },
    { t: "PDF and scanned notes", d: "Every tool works on PDFs and photographed handwriting, with text recognition on the device." },
    { t: "Personal reading profile", d: "SynFlow notices which tools actually help you finish pages and turns those on first." },
    { t: "Sync and phone reader", d: "Your settings on every laptop, and a reading mode for articles on your phone." },
]

const READS = ["Textbooks", "Research papers", "Long emails", "Terms and conditions", "Lecture notes", "News articles", "Documentation", "Case studies", "Cover letters", "Wikipedia rabbit holes"]

const FAQ = [
    { q: "Does SynFlow read my pages or send them anywhere?", a: "It notices how fast you change tabs and how you scroll, and keeps one number in your browser's own storage. No page text, history or keystrokes leave your laptop. The one exception is Simplify: the text you highlight goes to the API you set up, and only when you ask." },
    { q: "Do I need an API key?", a: "Only for Simplify. The ruler, bionic reading, read aloud, tints, dyslexia-friendly text, bursts and the shield all work without an account or a key." },
    { q: "I turned on a tool and nothing changed", a: "Tools work inside Focus Mode. Turning a tool on from the popup now switches Focus Mode on as well, so you see it straight away. Dyslexia-friendly text is gentle on purpose: a clearer font, more space between letters, words and lines, and no justified gaps." },
    { q: "Why do I have to use Developer mode?", a: "Listing on the Chrome Web Store comes later. Loading the unpacked folder is how every extension is tested, and Chrome may remind you that a developer extension is on. That's expected." },
    { q: "Is this a treatment for ADHD or dyslexia?", a: "No. It's a study aid that takes some friction off reading on a screen. It doesn't diagnose or treat anything." },
]

export default function Home() {
    return (
        <main>
            {/* hero */}
            <section className="dots relative flex min-h-[100dvh] items-center pb-16 pt-[calc(64px+env(safe-area-inset-top)+40px)]" style={{ ["--dots-at" as string]: "78% 55%" }} >
                <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
                    <div>
                        <p className="mb-6 font-mono text-[13px] text-[var(--muted)]">Free Chrome extension · for ADHD and dyslexia</p>
                        <RevealText as="h1" on="load" className="text-[clamp(42px,6vw,80px)] font-medium leading-[1.0] tracking-[-0.04em]">
                            A calmer page the moment your focus slips.
                        </RevealText>
                        <p className="mt-6 max-w-[44ch] text-[19px] leading-[1.6] text-[var(--ink-2)]">
                            SynFlow notices fast tab-hopping and jumpy scrolling, then turns on a <Mark on="load" delay={0.9}>reading ruler</Mark>, bionic text, read aloud and a soft tint. Nothing you read leaves your laptop.
                        </p>
                        <div className="mt-9 flex flex-wrap items-center gap-3">
                            <FlowButton href={ZIP} download="synflow-extension.zip" variant="solid">Download for Chrome</FlowButton>
                            <FlowButton href="#install" arrow={false}>How to install</FlowButton>
                        </div>
                        <p className="mt-4 font-mono text-[12px] text-[var(--muted)]">86 KB · Chrome, Edge, Brave, Arc · no account</p>
                    </div>
                    <LiveDemo />
                </div>
            </section>

            {/* the idea, read at scroll pace */}
            <section className="py-[18vh]">
                <div className="wrap">
                    <ScrollWords
                        text="Most reading tools wait for you to remember them. SynFlow watches for the moment your focus slips and steps in then, before the page is lost."
                        marked="steps in then,"
                    />
                </div>
            </section>

            {/* what people read: a slow strip, paused on hover */}
            <section aria-label="Things SynFlow helps you read" className="marquee-wrap overflow-hidden border-y border-[var(--line)] py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
                <div className="marquee">
                    {[0, 1].map((k) => (
                        <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
                            {READS.map((t) => (
                                <li key={t} className="flex items-center gap-8 pr-8 text-[clamp(20px,2.4vw,30px)] font-medium tracking-[-0.02em] text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)]">
                                    {t}<i className="h-[6px] w-7 rounded-full bg-[var(--sun)]" />
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </section>

            <NoticeScroll />
            <Lens />

            {/* drawings to play with */}
            <section className="py-24 sm:py-32">
                <div className="wrap">
                    <p className="mb-4 font-mono text-[13px] text-[var(--muted)]">Point at them</p>
                    <RevealText className="max-w-[20ch] text-[clamp(32px,4.4vw,54px)] font-medium leading-[1.04] tracking-[-0.03em]">Two of the tools, drawn in line.</RevealText>
                    <div className="mt-12 grid gap-4 md:grid-cols-2">
                        <article className="card rounded-[18px] p-6 sm:p-8">
                            <h3 className="text-[22px] font-medium tracking-[-0.01em]">The ruler</h3>
                            <p className="mt-2 max-w-[40ch] text-[16px] text-[var(--muted)]">Point at a line. It rises into the ruler and every other line sinks flat.</p>
                            <div className="mx-auto mt-6 max-w-[460px]"><HairlineFigure name="ruler" hi="var(--ink)" /></div>
                        </article>
                        <article className="card rounded-[18px] p-6 sm:p-8">
                            <h3 className="text-[22px] font-medium tracking-[-0.01em]">The burst</h3>
                            <p className="mt-2 max-w-[40ch] text-[16px] text-[var(--muted)]">Point around the dial to set a focus burst, one peg for every minute.</p>
                            <div className="mx-auto mt-6 max-w-[460px]"><HairlineFigure name="burst" hi="var(--ink)" /></div>
                        </article>
                    </div>
                </div>
            </section>

            {/* photographs */}
            <section className="pb-24">
                <div className="wrap grid gap-4 md:grid-cols-[1.3fr_1fr]">
                    <figure className="zoom relative min-h-[440px] overflow-hidden rounded-[24px]">
                        <img src="/img/photo-f133699571-960.jpg" srcSet="/img/photo-f133699571-500.jpg 500w, /img/photo-f133699571-960.jpg 960w" sizes="(max-width: 767px) 100vw, 56vw" alt="Friends talking and laughing at a busy bookshop table" className="absolute inset-0 h-full w-full object-cover [filter:saturate(.8)]" loading="lazy" />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgb(20_20_22/0.8)] to-transparent p-6 pt-28 sm:p-8 sm:pt-32">
                            <p className="max-w-[18ch] text-[clamp(26px,3.2vw,40px)] font-medium leading-[1.08] tracking-[-0.02em] text-[var(--cream)]">The world is loud. <Mark><span className="text-[var(--ink)]">Your page</span></Mark> doesn&apos;t have to be.</p>
                        </div>
                    </figure>
                    <div className="grid gap-4">
                        <figure className="zoom relative min-h-[220px] overflow-hidden rounded-[24px]">
                            <img src="/img/photo-f29679432-960.jpg" srcSet="/img/photo-f29679432-500.jpg 500w, /img/photo-f29679432-960.jpg 960w" sizes="(max-width: 767px) 100vw, 40vw" alt="A student reading a textbook at a desk by a window" className="absolute inset-0 h-full w-full object-cover [filter:saturate(.8)]" loading="lazy" />
                        </figure>
                        <div className="card rounded-[24px] p-6 sm:p-8">
                            <p className="font-mono text-[13px] text-[var(--muted)]">For anyone who reads on a screen</p>
                            <p className="mt-3 text-[22px] font-medium leading-[1.3] tracking-[-0.01em]">Textbooks, research papers, long emails, terms and conditions. Anything with too many words in a row.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* privacy */}
            <section id="privacy" className="border-t border-[var(--line)] py-24 sm:py-32">
                <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
                    <div>
                        <p className="mb-4 font-mono text-[13px] text-[var(--muted)]">Privacy</p>
                        <RevealText className="max-w-[16ch] text-[clamp(32px,4.4vw,54px)] font-medium leading-[1.04] tracking-[-0.03em]">Your reading stays on your laptop.</RevealText>
                        <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.65] text-[var(--muted)]">SynFlow counts how you move, never what you read. No account, no server, no analytics. Remove the extension and every number it kept goes with it.</p>
                    </div>
                    <dl className="grid gap-px overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
                        {[
                            { k: "0", v: "pages, keystrokes or history sent anywhere" },
                            { k: "3", v: "permissions: storage, tabs, the right-click menu" },
                            { k: "1", v: "thing that can leave: text you choose to Simplify" },
                            { k: "8", v: "points off the fatigue score per calm minute" },
                        ].map((s) => (
                            <div key={s.v} className="bg-[var(--paper)] p-6">
                                <dt className="font-mono text-[44px] leading-none tracking-[-0.04em] tabular-nums">{s.k}</dt>
                                <dd className="mt-3 text-[15px] leading-[1.5] text-[var(--muted)]">{s.v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* pricing: two small cards, the same size, so neither shouts */}
            <section id="pricing" className="border-t border-[var(--line)] py-24 sm:py-32">
                <div className="wrap">
                    <div className="mx-auto max-w-[880px]">
                        <p className="mb-4 text-center font-mono text-[13px] text-[var(--muted)]">Pricing</p>
                        <RevealText className="mx-auto max-w-[18ch] text-center text-[clamp(30px,3.8vw,46px)] font-medium leading-[1.06] tracking-[-0.03em]">Everything you need to read today is free.</RevealText>
                        <div className="mt-12 grid gap-3 md:grid-cols-2">
                            <article className="card flex flex-col rounded-[18px] p-6">
                                <div className="flex items-baseline justify-between">
                                    <h3 className="text-[18px] font-medium">Free</h3>
                                    <p className="font-mono text-[13px] text-[var(--muted)]">₹0 · forever</p>
                                </div>
                                <ul className="mt-5 grid gap-2 text-[14px] text-[var(--ink-2)]">
                                    {FREE.map((f) => <li key={f} className="flex gap-2.5"><Check className="mt-[3px] h-3.5 w-3.5 shrink-0" strokeWidth={2} />{f}</li>)}
                                </ul>
                                <div className="mt-auto pt-6"><FlowButton href={ZIP} download="synflow-extension.zip" variant="solid" size="sm">Download</FlowButton></div>
                            </article>
                            <article className="hatch flex flex-col rounded-[18px] border border-[var(--line)] bg-[var(--paper-2)] p-6">
                                <div className="flex items-baseline justify-between">
                                    <h3 className="text-[18px] font-medium">Pro</h3>
                                    <p className="font-mono text-[13px] text-[var(--muted)]">coming soon</p>
                                </div>
                                <ul className="mt-5 grid gap-2 text-[14px] text-[var(--ink-2)]">
                                    {PRO.map((f) => <li key={f.t} title={f.d} className="flex gap-2.5"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]" />{f.t}</li>)}
                                </ul>
                                <p className="mt-6 text-[13px] text-[var(--muted)]">Everything in Free, plus a study coach and tools for the people who help you.</p>
                            </article>
                        </div>
                    </div>
                </div>
            </section>

            <Install />

            {/* questions */}
            <section id="faq" className="pb-24 sm:pb-32">
                <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                    <h2 className="text-[clamp(30px,3.6vw,44px)] font-medium leading-[1.06] tracking-[-0.03em]">Questions people ask first</h2>
                    <div className="grid gap-2">
                        {FAQ.map((f) => (
                            <details key={f.q} className="rounded-[16px] border border-[var(--line)] px-5 py-4">
                                <summary className="flex items-center justify-between gap-4 text-[17px] font-medium">{f.q}<span className="faq-plus grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[18px] leading-none">+</span></summary>
                                <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.65] text-[var(--muted)]">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* close: no colour band, just the line and the marker */}
            <section className="dots relative overflow-hidden border-t border-[var(--line)] py-28 sm:py-40">
                <svg viewBox="0 0 600 600" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[min(760px,140vw)] -translate-x-1/2 -translate-y-1/2 text-[var(--ink)]" fill="none" aria-hidden>
                    {Array.from({ length: 72 }, (_, i) => (
                        <line key={i} x1="300" y1="8" x2="300" y2={i % 6 ? 16 : 26} stroke="currentColor" strokeOpacity={i % 6 ? 0.12 : 0.22} strokeWidth="1.5" transform={`rotate(${i * 5} 300 300)`} />
                    ))}
                    <circle cx="300" cy="300" r="262" stroke="currentColor" strokeOpacity=".08" />
                    <circle cx="300" cy="300" r="220" stroke="currentColor" strokeOpacity=".05" strokeDasharray="2 7" />
                </svg>
                <div className="wrap grid justify-items-center gap-8 text-center">
                    <RevealText className="max-w-[14ch] text-[clamp(40px,6.4vw,88px)] font-medium leading-[0.98] tracking-[-0.045em]">Give your focus a ruler.</RevealText>
                    <FlowButton href={ZIP} download="synflow-extension.zip" variant="solid">Download SynFlow</FlowButton>
                    <p className="font-mono text-[12px] text-[var(--muted)]">86 KB · free · no account</p>
                </div>
            </section>
        </main>
    )
}
