"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Code } from "lucide-react"
import { skills } from "@/lib/data"

export default function Skills() {
    const skillCategories = ["Frontend", "Backend", "Database", "Programming", "Tools", "Design"]

    return (
        <section id="skills" className="py-20 px-4 bg-slate-900/50">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                        Skills & Technologies
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
                </div>

                <div className="max-w-6xl mx-auto">
                    {skillCategories.map((category) => (
                        <div key={category} className="mb-12">
                            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <div
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${category === "Frontend"
                                            ? "bg-gradient-to-r from-blue-500 to-cyan-500"
                                            : category === "Backend"
                                                ? "bg-gradient-to-r from-green-500 to-emerald-500"
                                                : category === "Database"
                                                    ? "bg-gradient-to-r from-purple-500 to-pink-500"
                                                    : category === "Programming"
                                                        ? "bg-gradient-to-r from-amber-500 to-orange-500"
                                                        : category === "Tools"
                                                            ? "bg-gradient-to-r from-indigo-500 to-purple-500"
                                                            : "bg-gradient-to-r from-rose-500 to-pink-500"
                                        }`}
                                >
                                    <Code className="h-4 w-4 text-white" />
                                </div>
                                {category}
                            </h3>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {skills
                                    .filter((skill) => skill.category === category)
                                    .map((skill, index) => (
                                        <Card
                                            key={index}
                                            className="bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50 transition-all duration-300"
                                        >
                                            <CardContent className="p-4">
                                                <div className="flex justify-between items-center mb-3">
                                                    <span className="font-semibold text-white">{skill.name}</span>
                                                    <span className="text-sm text-slate-400">{skill.level}%</span>
                                                </div>
                                                <div className="w-full bg-slate-700 rounded-full h-2">
                                                    <div
                                                        className={`h-2 rounded-full transition-all duration-1000 ease-out ${category === "Frontend"
                                                                ? "bg-gradient-to-r from-blue-500 to-cyan-500"
                                                                : category === "Backend"
                                                                    ? "bg-gradient-to-r from-green-500 to-emerald-500"
                                                                    : category === "Database"
                                                                        ? "bg-gradient-to-r from-purple-500 to-pink-500"
                                                                        : category === "Programming"
                                                                            ? "bg-gradient-to-r from-amber-500 to-orange-500"
                                                                            : category === "Tools"
                                                                                ? "bg-gradient-to-r from-indigo-500 to-purple-500"
                                                                                : "bg-gradient-to-r from-rose-500 to-pink-500"
                                                            }`}
                                                        style={{ width: `${skill.level}%` }}
                                                    ></div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}