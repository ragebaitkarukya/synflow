/** The mark: a lens over three lines of text. The middle line runs out through the lens, the way the
    reading ruler holds one line across the whole page. One colour, drawn in currentColor. */
export function LogoMark({ size = 26, className = "" }: { size?: number; className?: string }) {
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" className={className} aria-hidden>
            <circle cx="32" cy="32" r="20" />
            <path d="M22 23.5h14" />
            <path d="M4 32h56" />
            <path d="M22 40.5h10" />
        </svg>
    )
}

export function Logo({ className = "" }: { className?: string }) {
    return (
        <span className={`inline-flex items-center gap-2 font-semibold tracking-[-0.02em] ${className}`}>
            <LogoMark />
            <span className="text-[19px]">synflow</span>
        </span>
    )
}
