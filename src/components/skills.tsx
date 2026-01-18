"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
    Cloud,
    Container,
    GitBranch,
    Server,
    Code2,
    Settings
} from "lucide-react";

const skillCategories = [
    {
        title: "Middleware",
        icon: Server,
        color: "from-indigo-500 to-blue-500",
        lightBg: "bg-indigo-100",
        skills: ["TIBCO Messaging", "TIBCO BusinessWorks", "Blue Yonder"],
    },
    {
        title: "DevOps & CI/CD",
        icon: GitBranch,
        color: "from-purple-500 to-pink-500",
        lightBg: "bg-purple-100",
        skills: ["Jenkins", "Docker", "CI/CD Pipelines", "Serverless"],
    },
    {
        title: "Cloud (AWS)",
        icon: Cloud,
        color: "from-cyan-500 to-blue-500",
        lightBg: "bg-cyan-100",
        skills: ["EC2", "CodeBuild", "CodePipeline", "ECR", "Docker Hub"],
    },
    {
        title: "Containers",
        icon: Container,
        color: "from-orange-500 to-red-500",
        lightBg: "bg-orange-100",
        skills: ["Docker", "Container Orchestration", "Image Building"],
    },
    {
        title: "Programming",
        icon: Code2,
        color: "from-green-500 to-emerald-500",
        lightBg: "bg-green-100",
        skills: ["Python", "Shell Scripting", "Automation"],
    },
    {
        title: "Tools & Platforms",
        icon: Settings,
        color: "from-yellow-500 to-orange-500",
        lightBg: "bg-yellow-100",
        skills: ["GitHub", "Microsoft 365", "Linux Admin"],
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

export function Skills() {
    return (
        <section className="py-24 px-4 bg-white dark:bg-slate-900">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
                        Technical <span className="text-cyan-600 dark:text-cyan-400">Skills</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {skillCategories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <motion.div key={category.title} variants={item}>
                                <Card className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-300 h-full group shadow-sm">
                                    <CardContent className="p-6">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} group-hover:scale-110 transition-transform duration-300`}>
                                                <Icon className="w-6 h-6 text-white" />
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{category.title}</h3>
                                        </div>
                                        <ul className="space-y-2">
                                            {category.skills.map((skill) => (
                                                <li key={skill} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category.color}`} />
                                                    {skill}
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
