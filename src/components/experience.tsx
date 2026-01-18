"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
    {
        company: "Hanker Analytics",
        role: "Technical Professional",
        period: "July 2024 – Present",
        description: "Leading technical initiatives in data science and analytics domain. Focusing on modern cloud-native solutions and technical leadership.",
        skills: ["Data Science", "Technical Leadership", "Cloud Solutions"],
        current: true,
    },
    {
        company: "Williams-Sonoma, Inc.",
        role: "Senior Middleware Administrator",
        period: "Previous Role",
        description: "Managed enterprise middleware systems and led systems engineering initiatives. Specialized in TIBCO messaging systems and DevOps practices for a global retail enterprise.",
        skills: ["TIBCO Messaging", "TIBCO BusinessWorks", "Jenkins", "Docker", "AWS", "CI/CD"],
        current: false,
    },
];

export function Experience() {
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
                        Work <span className="text-purple-600 dark:text-purple-400">Experience</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
                </motion.div>

                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 hidden md:block" />

                    <div className="space-y-8">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.company}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                <Card className="bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm hover:bg-slate-50 dark:hover:bg-white/10 transition-all duration-300 md:ml-16 relative shadow-sm">
                                    {/* Timeline dot */}
                                    <div className="absolute -left-[2.5rem] top-8 w-4 h-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 border-4 border-slate-50 dark:border-slate-950 hidden md:block" />

                                    <CardContent className="p-6">
                                        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Briefcase className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                                                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">{exp.role}</h3>
                                                    {exp.current && (
                                                        <Badge className="bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-500/30">
                                                            Current
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-lg text-indigo-600 dark:text-indigo-400 font-medium">{exp.company}</p>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                                <Calendar className="w-4 h-4" />
                                                <span className="text-sm">{exp.period}</span>
                                            </div>
                                        </div>

                                        <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                                            {exp.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            {exp.skills.map((skill) => (
                                                <Badge
                                                    key={skill}
                                                    variant="secondary"
                                                    className="bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/20 border-0"
                                                >
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
