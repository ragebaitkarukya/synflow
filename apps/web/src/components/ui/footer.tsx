import { Logo } from "./logo"

export function Footer() {
    return (
        <footer className="border-t border-[var(--line)] pb-[max(32px,env(safe-area-inset-bottom))] pt-12">
            <div className="wrap grid gap-8 text-[14px] text-[var(--muted)] md:grid-cols-[1.4fr_1fr_1fr]">
                <div className="grid gap-3">
                    <Logo className="text-[var(--ink)]" />
                    <p className="max-w-[34ch]">A focus layer for students who read differently. Free, and it runs on your own laptop.</p>
                </div>
                <ul className="grid content-start gap-2">
                    <li><a href="#tools" className="hover:text-[var(--ink)]">Tools</a></li>
                    <li><a href="#privacy" className="hover:text-[var(--ink)]">Privacy</a></li>
                    <li><a href="#pricing" className="hover:text-[var(--ink)]">Pricing</a></li>
                    <li><a href="#install" className="hover:text-[var(--ink)]">Install</a></li>
                    <li><a href="#faq" className="hover:text-[var(--ink)]">Questions</a></li>
                </ul>
                <p className="content-start">Made for students with ADHD and dyslexia. SynFlow is a study aid, not a medical treatment.</p>
            </div>
            <p className="wrap mt-10 text-[12px] text-[var(--muted)]/80" data-credits>
                Photographs: Tulane Public Relations (CC BY 2.0), Wikimedia Foundation (CC BY-SA 4.0), via Wikimedia Commons.
            </p>
        </footer>
    )
}
