import Link from "next/link"
import { Logo } from "./logo"
import { FlowButton } from "./flow-button"

const LINKS = [
    { href: "#notice", label: "How it works" },
    { href: "#tools", label: "Tools" },
    { href: "#privacy", label: "Privacy" },
    { href: "#pricing", label: "Pricing" },
    { href: "#install", label: "Install" },
]

export function Navbar() {
    return (
        <header className="site-bar fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] pt-[env(safe-area-inset-top)]">
            <nav className="wrap flex h-16 items-center justify-between gap-6">
                <Link href="/" aria-label="SynFlow home" className="press"><Logo /></Link>
                <ul className="hidden items-center gap-7 text-[15px] text-[var(--muted)] md:flex">
                    {LINKS.map((l) => (
                        <li key={l.href}><a href={l.href} className="transition-colors duration-200 hover:text-[var(--ink)]">{l.label}</a></li>
                    ))}
                </ul>
                <FlowButton href="#install" size="sm" variant="solid" arrow={false}>Download</FlowButton>
            </nav>
        </header>
    )
}
