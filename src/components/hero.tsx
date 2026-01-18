"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Linkedin, Github, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated gradient background - Light/Dark variants */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-indigo-100 to-slate-100 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-950">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-200/40 via-transparent to-transparent dark:from-indigo-900/20" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-200/40 via-transparent to-transparent dark:from-purple-900/20" />
            </div>

            {/* Floating orbs */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-400/30 dark:bg-indigo-500/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-400/20 dark:bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
            <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-cyan-400/20 dark:bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-500" />

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 dark:bg-white/5 backdrop-blur-sm border border-black/10 dark:border-white/10 mb-8">
                        <MapPin className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        <span className="text-sm text-slate-600 dark:text-slate-300">Chennai, Tamil Nadu, India</span>
                    </div>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold mb-6"
                >
                    <span className="text-slate-800 dark:text-white">Hi, I&apos;m </span>
                    <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
                        Vignesh Thyagarajan
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto"
                >
                    DevOps Engineer & Middleware Specialist crafting scalable solutions with
                    <span className="text-indigo-600 dark:text-indigo-400"> TIBCO</span>,
                    <span className="text-purple-600 dark:text-purple-400"> Docker</span>, &
                    <span className="text-cyan-600 dark:text-cyan-400"> AWS</span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white border-0">
                        <Mail className="w-5 h-5 mr-2" />
                        Get in Touch
                    </Button>
                    <Button size="lg" variant="outline" className="border-slate-300 dark:border-white/20 text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10">
                        <Linkedin className="w-5 h-5 mr-2" />
                        LinkedIn
                    </Button>
                    <Button size="lg" variant="outline" className="border-slate-300 dark:border-white/20 text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10">
                        <Github className="w-5 h-5 mr-2" />
                        GitHub
                    </Button>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <ChevronDown className="w-8 h-8 text-slate-400 dark:text-slate-500" />
                </motion.div>
            </motion.div>
        </section>
    );
}
