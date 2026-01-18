"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Github, MapPin, Send } from "lucide-react";

export function Contact() {
    return (
        <section className="py-24 px-4 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
                        Let&apos;s <span className="text-cyan-600 dark:text-cyan-400">Connect</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto rounded-full mb-6" />
                    <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
                        I&apos;m always open to discussing new projects, opportunities, or just having a chat about technology and DevOps.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Card className="bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm overflow-hidden shadow-sm">
                        <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500" />
                        <CardContent className="p-8">
                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Contact Info */}
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-colors group">
                                        <div className="p-3 rounded-lg bg-indigo-100 dark:bg-indigo-500/20 group-hover:bg-indigo-200 dark:group-hover:bg-indigo-500/30 transition-colors">
                                            <MapPin className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-400 dark:text-slate-500">Location</p>
                                            <p className="font-medium">Chennai, Tamil Nadu, India</p>
                                        </div>
                                    </div>

                                    <a
                                        href="https://www.linkedin.com/in/vignesh-thyagarajan-24038917b/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-colors group"
                                    >
                                        <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-500/20 group-hover:bg-blue-200 dark:group-hover:bg-blue-500/30 transition-colors">
                                            <Linkedin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-400 dark:text-slate-500">LinkedIn</p>
                                            <p className="font-medium">Vignesh Thyagarajan</p>
                                        </div>
                                    </a>

                                    <a
                                        href="https://github.com/vignesh-thyagarajan"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-colors group"
                                    >
                                        <div className="p-3 rounded-lg bg-slate-200 dark:bg-slate-500/20 group-hover:bg-slate-300 dark:group-hover:bg-slate-500/30 transition-colors">
                                            <Github className="w-5 h-5 text-slate-700 dark:text-slate-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-400 dark:text-slate-500">GitHub</p>
                                            <p className="font-medium">vignesh-thyagarajan</p>
                                        </div>
                                    </a>
                                </div>

                                {/* CTA */}
                                <div className="flex flex-col justify-center items-center text-center md:text-left md:items-start">
                                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
                                        Ready to collaborate?
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                                        Feel free to reach out for projects, job opportunities, or just a friendly conversation.
                                    </p>
                                    <Button
                                        size="lg"
                                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white border-0"
                                    >
                                        <Send className="w-5 h-5 mr-2" />
                                        Get in Touch
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-16 text-center"
                >
                    <p className="text-slate-500 dark:text-slate-500">
                        © {new Date().getFullYear()} Vignesh Thyagarajan. Built with Next.js & shadcn/ui
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
