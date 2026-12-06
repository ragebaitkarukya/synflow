"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"

type Props = {
    text?: ReactNode
    children?: ReactNode
    href?: string
    /** set for a file download (the extension zip) */
    download?: string | boolean
    /** the arrows that swap on hover; leave off for buttons that don't go anywhere */
    arrow?: boolean
    /** outline: ink ring that floods ink on hover. solid: ink fill that floods yellow on hover. */
    variant?: "outline" | "solid"
    /** solid fill colour, any CSS colour */
    color?: string
    size?: "md" | "sm"
    className?: string
    type?: "button" | "submit"
    onClick?: () => void
    disabled?: boolean
    "aria-label"?: string
    /** the colour that grows out of the centre on hover */
    flood?: string
}

/**
 * The site's one button. On hover the ring rounds into a soft square, a dark circle
 * grows out of the centre, and (with arrow) the right arrow leaves as a new one enters
 * from the left. Hover only fires on devices with a real pointer (Tailwind 4 gates it).
 */
export function FlowButton({
    text, children, href, download, arrow = true, variant = "outline", color = "var(--ink)", flood,
    size = "md", className = "", type = "button", onClick, disabled, ...rest
}: Props) {
    const label = children ?? text ?? "Continue"
    const solid = variant === "solid"
    const cls =
        `group relative inline-flex items-center justify-center gap-1 overflow-hidden rounded-[100px] border-[1.5px] font-semibold cursor-pointer ` +
        `transition-[border-radius,border-color,color,transform] duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:rounded-[12px] active:scale-[0.95] disabled:pointer-events-none disabled:opacity-60 ` +
        (size === "md" ? "h-12 px-8 text-[15px] " : "h-10 px-6 text-[14px] ") +
        (solid ? "border-transparent text-[var(--paper)] hover:text-[var(--ink)] " : "border-[var(--ink)]/40 bg-transparent text-[var(--ink)] hover:border-transparent hover:text-[var(--paper)] ") +
        className

    const inner = (
        <>
            {arrow && (
                <ArrowRight
                    aria-hidden
                    className={`absolute left-[-25%] z-[9] h-4 w-4 fill-none transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:left-4 ${solid ? "stroke-[var(--paper)] group-hover:stroke-[var(--ink)]" : "stroke-[var(--ink)] group-hover:stroke-[var(--paper)]"}`}
                />
            )}
            <span className={`relative z-[1] whitespace-nowrap transition-transform duration-[800ms] ease-out ${arrow ? "-translate-x-3 group-hover:translate-x-3" : ""}`}>
                {label}
            </span>
            <span
                aria-hidden
                className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-[50%] opacity-0 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:h-[260px] group-hover:w-[260px] group-hover:opacity-100"
                style={{ backgroundColor: flood ?? (solid ? "var(--sun)" : "var(--ink)") }}
            />
            {arrow && (
                <ArrowRight
                    aria-hidden
                    className={`absolute right-4 z-[9] h-4 w-4 fill-none transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:right-[-25%] ${solid ? "stroke-[var(--paper)] group-hover:stroke-[var(--ink)]" : "stroke-[var(--ink)] group-hover:stroke-[var(--paper)]"}`}
                />
            )}
        </>
    )

    const style = solid ? { backgroundColor: color } : undefined

    if (href && (download || /^(https?:|mailto:)/.test(href) || href.endsWith(".zip"))) {
        return <a href={href} download={download} className={cls} style={style} onClick={onClick} {...rest}>{inner}</a>
    }
    if (href) return <Link href={href} className={cls} style={style} onClick={onClick} {...rest}>{inner}</Link>
    return <button type={type} className={cls} style={style} onClick={onClick} disabled={disabled} {...rest}>{inner}</button>
}
