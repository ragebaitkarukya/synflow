"use client";

import React from "react";
import { Check, Sparkles, Building2, Zap } from "lucide-react";
import { cn } from "./utils";
import { LiquidButton } from "./liquid-glass-button";

export const CreativePricing = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 w-full">
            {/* Freemium Tier */}
            <div className="relative p-8 bg-zinc-900 border border-zinc-800 rounded-3xl flex flex-col justify-between hover:border-zinc-700 transition-colors">
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-medium text-white">Core Free</h3>
                        <Zap className="w-5 h-5 text-zinc-400" />
                    </div>
                    <div className="mb-6 flex items-baseline">
                        <span className="text-4xl font-bold text-white">₹0</span>
                        <span className="text-zinc-500 ml-2">/ forever</span>
                    </div>
                    <p className="text-sm text-zinc-400 mb-8 border-b border-zinc-800 pb-8">
                        Essential focus tools for independent learners to build better habits.
                    </p>
                    <ul className="space-y-4 mb-8">
                        <li className="flex items-center text-zinc-300 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-500" /> Auto-Dimming & Tint
                        </li>
                        <li className="flex items-center text-zinc-300 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-500" /> Reading Ruler
                        </li>
                        <li className="flex items-center text-zinc-300 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-500" /> Bionic Text (Basic)
                        </li>
                        <li className="flex items-center text-zinc-300 text-sm opacity-50">
                            <Check className="w-4 h-4 mr-3 text-zinc-600" /> Extraneous Load Alerts
                        </li>
                        <li className="flex items-center text-zinc-300 text-sm opacity-50">
                            <Check className="w-4 h-4 mr-3 text-zinc-600" /> AI Simplification
                        </li>
                    </ul>
                </div>
                <LiquidButton className="w-full py-6 rounded-full text-black bg-white hover:bg-zinc-200">
                    Get Started
                </LiquidButton>
            </div>

            {/* Pro Tier */}
            <div className="relative p-8 bg-gradient-to-b from-blue-900/40 to-zinc-900 border border-blue-500/50 rounded-3xl flex flex-col justify-between shadow-2xl shadow-blue-900/20 transform md:-translate-y-4">
                <div className="absolute top-0 right-8 transform -translate-y-1/2">
                    <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center">
                        <Sparkles className="w-3 h-3 mr-1" /> Recommended
                    </span>
                </div>
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-medium text-white">Pro Flow</h3>
                    </div>
                    <div className="mb-6 flex items-baseline">
                        <span className="text-4xl font-bold text-white">₹499</span>
                        <span className="text-blue-300/60 ml-2">/ month</span>
                    </div>
                    <p className="text-sm text-blue-200/80 mb-8 border-b border-blue-500/30 pb-8">
                        Advanced local AI and comprehensive telemetry for peak cognitive performance.
                    </p>
                    <ul className="space-y-4 mb-8">
                        <li className="flex items-center text-zinc-100 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-400" /> Everything in Free
                        </li>
                        <li className="flex items-center text-zinc-100 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-400" /> Unlimited AI Simplifications
                        </li>
                        <li className="flex items-center text-zinc-100 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-400" /> WebRTC Focus Room Access
                        </li>
                        <li className="flex items-center text-zinc-100 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-400" /> Detailed Flow State Analytics
                        </li>
                        <li className="flex items-center text-zinc-100 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-400" /> Parent/Guardian Portal Link
                        </li>
                    </ul>
                </div>
                <LiquidButton className="w-full py-6 rounded-full text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30">
                    Subscribe Now
                </LiquidButton>
            </div>

            {/* Institutions */}
            <div className="relative p-8 bg-zinc-900 border border-zinc-800 rounded-3xl flex flex-col justify-between hover:border-zinc-700 transition-colors">
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-medium text-white">Institutions</h3>
                        <Building2 className="w-5 h-5 text-zinc-400" />
                    </div>
                    <div className="mb-6 flex items-baseline">
                        <span className="text-4xl font-bold text-white">Custom</span>
                    </div>
                    <p className="text-sm text-zinc-400 mb-8 border-b border-zinc-800 pb-8">
                        B2B licensing for coaching centers and schools via LTI 1.3 integration.
                    </p>
                    <ul className="space-y-4 mb-8">
                        <li className="flex items-center text-zinc-300 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-500" /> All Pro Features for Roster
                        </li>
                        <li className="flex items-center text-zinc-300 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-500" /> Educator Learning Analytics
                        </li>
                        <li className="flex items-center text-zinc-300 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-500" /> LTI 1.3 & OneRoster SSO
                        </li>
                        <li className="flex items-center text-zinc-300 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-500" /> High-Stakes Exam Mode
                        </li>
                        <li className="flex items-center text-zinc-300 text-sm">
                            <Check className="w-4 h-4 mr-3 text-blue-500" /> Caliper/xAPI Exports
                        </li>
                    </ul>
                </div>
                <LiquidButton className="w-full py-6 rounded-full text-white bg-zinc-800 hover:bg-zinc-700">
                    Contact Sales
                </LiquidButton>
            </div>
        </div>
    );
};
