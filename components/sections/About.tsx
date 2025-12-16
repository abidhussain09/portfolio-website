"use client"

import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, MapPin, Code, Briefcase, Trophy, Users } from "lucide-react"

export default function About() {
    return (
        <section id="about" className="py-20 px-4 bg-slate-900/50">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        About Me
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                    <div className="space-y-6">
                        <div className="prose prose-lg prose-invert">
                            <p className="text-slate-300 leading-relaxed text-lg">
                                I&apos;m a{" "}
                                <span className="text-blue-400 font-semibold">
                                    full stack developer and a passionate Software Engineering enthusiast
                                </span>{" "}
                                at <span className="text-purple-400 font-semibold">NIT Patna</span> with a strong focus on{" "}
                                <span className="text-green-400 font-semibold">MERN+Next.js</span>. I&apos;ve developed scalable web
                                applications serving <span className="text-amber-400 font-semibold">200+ users</span>.
                            </p>
                            <p className="text-slate-300 leading-relaxed text-lg mt-4">
                                My journey combines <span className="text-pink-400 font-semibold">technical skills</span> with{" "}
                                <span className="text-cyan-400 font-semibold">problem-solving abilities</span>. I specialize in
                                building webapp platforms and interactive web experiences using modern technologies like MERN stack
                                and Next.js.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                                <div className="flex items-center gap-3 mb-2">
                                    <GraduationCap className="h-5 w-5 text-blue-400" />
                                    <span className="font-semibold text-white">Education</span>
                                </div>
                                <p className="text-slate-300 text-sm">B.Tech Electronics and Communication</p>
                                <p className="text-slate-400 text-xs">NIT Patna • CGPA: 8.7</p>
                            </div>
                            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                                <div className="flex items-center gap-3 mb-2">
                                    <MapPin className="h-5 w-5 text-purple-400" />
                                    <span className="font-semibold text-white">Location</span>
                                </div>
                                <p className="text-slate-300 text-sm">Patna, India</p>
                                <p className="text-slate-400 text-xs">Open to Remote</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {[
                            { icon: Code, value: "3+", label: "Personal Projects", color: "from-blue-500 to-blue-600" },
                            { icon: Briefcase, value: "1", label: "Freelance Projects", color: "from-green-500 to-green-600" },
                            { icon: Trophy, value: "3+", label: "Major Achievements", color: "from-purple-500 to-purple-600" },
                            { icon: Users, value: "500+", label: "Students Mentored", color: "from-amber-500 to-amber-600" },
                        ].map((item, index) => (
                            <Card
                                key={index}
                                className="bg-slate-800/50 border-slate-700/50 hover:bg-slate-800/70 transition-all duration-300 group hover:scale-105"
                            >
                                <CardContent className="p-6 text-center">
                                    <div
                                        className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${item.color} rounded-xl mb-3 text-white group-hover:scale-110 transition-transform duration-300`}
                                    >
                                        <item.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-1">{item.value}</h3>
                                    <p className="text-sm text-slate-400">{item.label}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}