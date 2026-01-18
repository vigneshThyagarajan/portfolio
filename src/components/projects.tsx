"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Cloud, Container } from "lucide-react";

const projects = [
    {
        title: "Serverless Jenkins Slaves with Docker-Based CI",
        description: "Designed and implemented a solution using Docker containers as Jenkins slaves to run CI stages efficiently without permanent infrastructure overhead. Enables on-demand compute for build pipelines.",
        tags: ["Jenkins", "Docker", "CI/CD", "EC2", "Serverless"],
        icon: Container,
        gradient: "from-indigo-500 to-purple-500",
    },
    {
        title: "AWS Python CI Pipeline",
        description: "Developed a comprehensive CI project that builds a Python application into a Docker image and automates the push to Docker Hub using AWS CodeBuild and CodePipeline services.",
        tags: ["AWS", "Python", "Docker", "CodePipeline", "CodeBuild"],
        icon: Cloud,
        gradient: "from-cyan-500 to-blue-500",
    },
];

export function Projects() {
    return (
        <section className="py-24 px-4 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
                        Featured <span className="text-indigo-600 dark:text-indigo-400">Projects</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => {
                        const Icon = project.icon;
                        return (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                <Card className="bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm hover:bg-slate-50 dark:hover:bg-white/10 transition-all duration-300 h-full group overflow-hidden shadow-sm">
                                    {/* Gradient top border */}
                                    <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className={`p-3 rounded-xl bg-gradient-to-br ${project.gradient} group-hover:scale-110 transition-transform duration-300`}>
                                                <Icon className="w-6 h-6 text-white" />
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-800 dark:text-white flex-1 leading-tight">
                                                {project.title}
                                            </h3>
                                        </div>

                                        <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.tags.map((tag) => (
                                                <Badge
                                                    key={tag}
                                                    variant="secondary"
                                                    className="bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/20 border-0"
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>

                                        <div className="flex gap-3">
                                            <Button variant="outline" size="sm" className="border-slate-300 dark:border-white/20 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-800 dark:hover:text-white">
                                                <Github className="w-4 h-4 mr-2" />
                                                Code
                                            </Button>
                                            <Button variant="outline" size="sm" className="border-slate-300 dark:border-white/20 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-800 dark:hover:text-white">
                                                <ExternalLink className="w-4 h-4 mr-2" />
                                                Demo
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
