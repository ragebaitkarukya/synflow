import type { Metadata, Viewport } from "next"
import { Lexend, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/ui/navbar"
import { Footer } from "@/components/ui/footer"
import { SmoothScroll } from "@/components/motion/smooth-scroll"
import { Preloader } from "@/components/motion/preloader"

// Lexend was designed to make reading easier; it is the face SynFlow's own readers would pick.
const sans = Lexend({ subsets: ["latin"], variable: "--font-lexend" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono" })

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: "#f7f7f5",
}

export const metadata: Metadata = {
    metadataBase: new URL("https://synflow-lilac.vercel.app"),
    title: { default: "SynFlow: a calmer browser for students with ADHD and dyslexia", template: "%s · SynFlow" },
    description:
        "A free Chrome extension that notices when your focus slips and calms the page: a reading ruler, bionic text, soft tints and short focus bursts. Runs on your laptop.",
    keywords: ["ADHD study tool", "dyslexia reading", "bionic reading extension", "reading ruler", "focus extension", "Chrome extension for students"],
    openGraph: {
        type: "website",
        siteName: "SynFlow",
        title: "SynFlow: a calmer browser for students with ADHD and dyslexia",
        description: "Reading ruler, bionic text, soft tints and focus bursts that switch on when your focus slips. Free, on your laptop.",
        images: [{ url: "/img/photo-f29679432-960.jpg", width: 960, height: 637, alt: "A student reading a textbook at a desk by the window" }],
    },
    robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("synflow-preloaded"))document.documentElement.dataset.preloaded="1"}catch(e){}` }} />
            </head>
            <body className="font-sans antialiased">
                <Preloader />
                <SmoothScroll />
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    )
}
