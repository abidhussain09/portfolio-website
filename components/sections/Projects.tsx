"use client"

import { freelanceProjects, personalProjects } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Github, Users, Clock, Code, CheckCircle, Star, Target, TrendingUp, Lightbulb } from "lucide-react"

export default function Projects() {
    return (
        <>
            {/* Freelance Section */}
            <section id="freelance" className="py-20 px-4">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                            Freelance Experience
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-600 mx-auto rounded-full"></div>
                        <p className="text-slate-400 mt-4 text-lg">
                            Developed EdTech platform serving 200+ users with personalized dashboards and analytics
                        </p>
                    </div>

                    <div className="space-y-8 max-w-6xl mx-auto">
                        {freelanceProjects.map((project, index) => (
                            <Card
                                key={index}
                                className="bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50 transition-all duration-300 overflow-hidden"
                            >
                                <CardHeader className="pb-4">
                                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                                        <div className="flex-1">
                                            <CardTitle className="text-xl text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                                                {project.title}
                                            </CardTitle>
                                            <CardDescription className="text-slate-400 mb-3">
                                                Client:{" "}
                                                <span className="text-purple-400 font-semibold underline">
                                                    {project.client}
                                                </span>
                                            </CardDescription>
                                            <p className="text-slate-300 leading-relaxed">{project.description}</p>
                                        </div>
                                        <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:text-right">
                                            <div className="bg-slate-700/50 px-4 py-2 rounded-lg">
                                                <div className="flex items-center gap-2 text-green-400 mb-1">
                                                    <Users className="h-4 w-4" />
                                                    <span className="font-semibold">{project.budget}</span>
                                                </div>
                                                <p className="text-xs text-slate-400">Active Users</p>
                                            </div>
                                            <div className="bg-slate-700/50 px-4 py-2 rounded-lg">
                                                <div className="flex items-center gap-2 text-blue-400 mb-1">
                                                    <Clock className="h-4 w-4" />
                                                    <span className="font-semibold">{project.duration}</span>
                                                </div>
                                                <p className="text-xs text-slate-400">May 2024-July 2024</p>
                                            </div>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid md:grid-cols-3 gap-6">
                                        <div>
                                            <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                                                <Code className="h-4 w-4 text-blue-400" />
                                                Technologies
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {project.technologies?.map((tech) => (
                                                    <Badge
                                                        key={tech}
                                                        variant="secondary"
                                                        className="bg-slate-700/50 text-slate-300 border-slate-600"
                                                    >
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                                                <Target className="h-4 w-4 text-green-400" />
                                                Key Outcomes
                                            </h4>
                                            <ul className="space-y-1">
                                                {project.outcomes?.map((outcome, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                                                        <CheckCircle className="h-3 w-3 text-green-400 flex-shrink-0" />
                                                        {outcome}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                                                <Star className="h-4 w-4 text-amber-400" />
                                                Client Feedback
                                            </h4>
                                            <blockquote className="text-slate-300 text-sm italic border-l-2 border-purple-500 pl-3">
                                                &quot;{project.testimonial}&quot;
                                            </blockquote>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Personal Projects Section */}
            <section id="projects" className="py-20 px-4 bg-slate-900/50">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Personal Projects
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-600 mx-auto rounded-full"></div>
                        <p className="text-slate-400 mt-4 text-lg">
                            Innovative solutions built with passion and cutting-edge technology
                        </p>
                    </div>

                    <div className="space-y-16 max-w-7xl mx-auto">
                        {personalProjects.map((project, index) => (
                            <div
                                key={index}
                                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
                            >
                                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                                    <div className="relative overflow-hidden h-[300px] sm:h-[400px] md:h-[300px] lg:h-[400px] w-full rounded-xl">
                                        <Image
                                            src={project.image || "/placeholder.svg"}
                                            alt={project.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <div className="flex gap-3">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    asChild
                                                    className="bg-slate-900/80 border-slate-600 hover:bg-slate-800"
                                                >
                                                    <Link href={project.github} target="_blank" rel="noopener noreferrer">
                                                        <Github className="h-4 w-4 mr-2" />
                                                        Code
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                                    <div>
                                        <h3 className="text-3xl font-bold text-white mb-3">{project.title}</h3>
                                        <p className="text-slate-300 text-lg leading-relaxed mb-4">{project.description}</p>
                                        <p className="text-slate-400 leading-relaxed">{project.longDescription}</p>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                                            <div className="flex items-center gap-2 mb-2">
                                                <TrendingUp className="h-4 w-4 text-green-400" />
                                                <span className="font-semibold text-white text-sm">Impact</span>
                                            </div>
                                            <p className="text-slate-300 text-sm">{project.impact}</p>
                                        </div>
                                        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Lightbulb className="h-4 w-4 text-amber-400" />
                                                <span className="font-semibold text-white text-sm">Challenge</span>
                                            </div>
                                            <p className="text-slate-300 text-sm">{project.challenges}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                                            <Code className="h-4 w-4 text-blue-400" />
                                            Technologies Used
                                        </h4>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.technologies.map((tech) => (
                                                <Badge key={tech} variant="secondary" className="bg-black text-white">
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}