"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { User, Target, Zap } from "lucide-react";

export function About() {
    return (
        <section className="py-24 px-4 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
                        About <span className="text-indigo-600 dark:text-indigo-400">Me</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                            I&apos;m a technical professional with a strong background in <span className="text-indigo-600 dark:text-indigo-400 font-semibold">Middleware Administration</span> and <span className="text-purple-600 dark:text-purple-400 font-semibold">DevOps</span>. With experience at global enterprises, I specialize in automating CI/CD pipelines and managing enterprise messaging systems.
                        </p>
                        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                            Having transitioned from a Senior Middleware Administrator role at <span className="text-cyan-600 dark:text-cyan-400 font-semibold">Williams-Sonoma, Inc.</span> to a fresh opportunity at <span className="text-indigo-600 dark:text-indigo-400 font-semibold">Hanker Analytics</span>, I bring expertise in Docker, AWS, and TIBCO technologies.
                        </p>
                        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                            My passion lies in building efficient, scalable infrastructure solutions and integrating modern cloud-native tools into enterprise workflows.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="grid gap-6"
                    >
                        <Card className="bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm hover:bg-slate-50 dark:hover:bg-white/10 transition-all duration-300 shadow-sm">
                            <CardContent className="p-6 flex items-start gap-4">
                                <div className="p-3 rounded-lg bg-indigo-100 dark:bg-indigo-500/20">
                                    <User className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">Electronics & Communication</h3>
                                    <p className="text-slate-500 dark:text-slate-400">B.E. from Valliammai Engineering College (2016-2020)</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm hover:bg-slate-50 dark:hover:bg-white/10 transition-all duration-300 shadow-sm">
                            <CardContent className="p-6 flex items-start gap-4">
                                <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-500/20">
                                    <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">Middleware Expert</h3>
                                    <p className="text-slate-500 dark:text-slate-400">TIBCO Messaging & BusinessWorks certified professional</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm hover:bg-slate-50 dark:hover:bg-white/10 transition-all duration-300 shadow-sm">
                            <CardContent className="p-6 flex items-start gap-4">
                                <div className="p-3 rounded-lg bg-cyan-100 dark:bg-cyan-500/20">
                                    <Zap className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">DevOps Practitioner</h3>
                                    <p className="text-slate-500 dark:text-slate-400">Docker, Jenkins, AWS pipelines & cloud automation</p>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
