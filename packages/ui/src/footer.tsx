import React from 'react';
import Link from 'next/link';
import { ArrowRight, Twitter, Github, Linkedin, Mail } from 'lucide-react';
import { BackgroundBoxes } from "./background-boxes";
import { LiquidButton } from "./liquid-glass-button";

export function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: "Product",
            links: [
                { name: "Features", url: "/features" },
                { name: "Pricing", url: "/pricing" },
                { name: "For Students", url: "/students" },
                { name: "For Educators", url: "/educators" },
                { name: "Changelog", url: "#" },
            ]
        },
        {
            title: "Resources",
            links: [
                { name: "Blog", url: "#" },
                { name: "Documentation", url: "#" },
                { name: "Community", url: "#" },
                { name: "Help Center", url: "#" },
            ]
        },
        {
            title: "Legal",
            links: [
                { name: "Privacy Policy", url: "#" },
                { name: "Terms of Service", url: "#" },
                { name: "Cookie Policy", url: "#" },
            ]
        }
    ];

    return (
        <footer className="relative w-full min-h-[500px] border-t border-zinc-200 dark:border-zinc-800 bg-zinc-950 overflow-hidden text-white flex flex-col justify-end pb-12">
            <BackgroundBoxes className="opacity-40" />
            <div className="absolute inset-0 w-full h-full bg-zinc-950 [mask-image:linear-gradient(to_bottom,transparent,black)] pointer-events-none" />
            <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center pt-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 w-full">
                    <div className="lg:col-span-2 space-y-6">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">SynFlow</span>
                        </Link>
                        <p className="text-zinc-400 max-w-sm text-sm leading-relaxed">
                            An adaptive digital therapeutic ecosystem that minimizes cognitive friction for individuals with ADHD and dyslexia. Focus better, study smarter.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="p-2 bg-white/5 border border-white/10 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                                <Twitter className="w-4 h-4" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                            <Link href="#" className="p-2 bg-white/5 border border-white/10 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                                <Github className="w-4 h-4" />
                                <span className="sr-only">GitHub</span>
                            </Link>
                            <Link href="#" className="p-2 bg-white/5 border border-white/10 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                                <Linkedin className="w-4 h-4" />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                        </div>
                    </div>

                    {footerLinks.map((section) => (
                        <div key={section.title} className="space-y-6">
                            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">{section.title}</h3>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.url} className="text-zinc-400 hover:text-blue-400 hover:translate-x-1 inline-block transition-all text-sm">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-16 w-full pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-zinc-500 text-sm">
                        &copy; {currentYear} SynFlow Technologies. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-6 text-sm text-zinc-500">
                        <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                        <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                        <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                        <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                        <Link href="#" className="hover:text-white transition-colors">Contact</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
