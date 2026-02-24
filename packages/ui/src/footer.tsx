"use client";

import * as React from "react";
import Link from "next/link";
import { Brain, Heart, ArrowRight, Github, Twitter, Linkedin } from "lucide-react";
import { cn } from "./utils";
import { LiquidButton } from "./liquid-glass-button";

export function Footer() {
    return (
        <footer className="relative border-t border-white/10 bg-zinc-950 text-white overflow-hidden mt-20">
            {/* Background radial gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-blue-900/20 via-zinc-950 to-zinc-950 z-0" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

                    {/* Brand */}
                    <div className="flex flex-col space-y-6">
                        <Link href="/" className="flex items-center space-x-2">
                            <Brain className="w-8 h-8 text-blue-500" />
                            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
                                SynFlow
                            </span>
                        </Link>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
                            The first truly autonomous, predictive digital therapeutic that removes cognitive friction for neurodivergent learners in real time.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Solutions */}
                    <div className="flex flex-col space-y-4">
                        <h3 className="text-base font-semibold text-white">Solutions</h3>
                        <ul className="flex flex-col space-y-3">
                            <li><Link href="/students" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">For Students</Link></li>
                            <li><Link href="/educators" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">For Educators</Link></li>
                            <li><Link href="/pricing" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">Pricing</Link></li>
                            <li><a href="#" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">Focus Room</a></li>
                        </ul>
                    </div>

                    {/* Features */}
                    <div className="flex flex-col space-y-4">
                        <h3 className="text-base font-semibold text-white">Features</h3>
                        <ul className="flex flex-col space-y-3">
                            <li><Link href="/features" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">Adaptive Focus Engine</Link></li>
                            <li><Link href="/features" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">Bionic Text</Link></li>
                            <li><Link href="/features" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">Reading Ruler</Link></li>
                            <li><Link href="/features" className="text-zinc-400 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">AI Simplification</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter / CTA */}
                    <div className="flex flex-col space-y-4">
                        <h3 className="text-base font-semibold text-white">Stay Updated</h3>
                        <p className="text-zinc-400 text-sm">Sign up for early beta access and product updates.</p>
                        <form className="relative group mt-2" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-500"
                            />
                            <LiquidButton
                                type="button"
                                size="sm"
                                className="absolute right-1 top-1 bottom-1 px-4 rounded-full text-sm font-medium bg-blue-600 text-white"
                            >
                                Join <ArrowRight className="w-4 h-4 ml-1" />
                            </LiquidButton>
                        </form>
                    </div>

                </div>

                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-zinc-500">
                    <p>© 2026 SynFlow. All rights reserved.</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <span className="hidden md:inline text-zinc-700 mx-1">•</span>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <span className="hidden md:inline text-zinc-700 mx-1">•</span>
                        <span className="flex items-center">Made with <Heart className="w-3 h-3 mx-1 text-red-500 fill-red-500" /> in Kota</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
