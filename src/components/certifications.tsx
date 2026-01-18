"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, CheckCircle, ExternalLink } from "lucide-react";

const certifications = [
    {
        title: "TCA - TIBCO® Messaging",
        issuer: "TIBCO Software Inc.",
        verified: true,
        credlyUrl: "https://www.credly.com/badges/1cda2d54-1bd7-4e0b-8444-fe3630dace00",
    },
    {
        title: "TCA - TIBCO BusinessWorks™",
        issuer: "TIBCO Software Inc.",
        verified: true,
        credlyUrl: "#",
    },
];

export function Certifications() {
    return (
        <section className="py-24 px-4 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
                        <span className="text-yellow-600 dark:text-yellow-400">Certifications</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <Card className="bg-white dark:bg-gradient-to-br dark:from-white/5 dark:to-white/[0.02] border-slate-200 dark:border-white/10 backdrop-blur-sm hover:border-yellow-400 dark:hover:border-yellow-500/30 transition-all duration-300 h-full group shadow-sm">
                                <CardContent className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 group-hover:scale-110 transition-transform duration-300">
                                            <Award className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{cert.title}</h3>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">{cert.issuer}</p>

                                            <div className="flex items-center gap-3">
                                                {cert.verified && (
                                                    <Badge className="bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-500/30 gap-1">
                                                        <CheckCircle className="w-3 h-3" />
                                                        Verified
                                                    </Badge>
                                                )}
                                                <a
                                                    href={cert.credlyUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 flex items-center gap-1 transition-colors"
                                                >
                                                    <ExternalLink className="w-3 h-3" />
                                                    View on Credly
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
