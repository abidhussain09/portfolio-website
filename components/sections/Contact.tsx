"use client"

import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function Contact() {
    return (
        <section id="contact" className="py-20 px-4">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                        Let&apos;s Work Together
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-rose-600 mx-auto rounded-full"></div>
                    <p className="text-slate-400 mt-4 text-lg">
                        Ready to learn, collaborate, and grow. Available for full-time, internships, or freelance projects.
                    </p>
                </div>

                <div className="grid lg:grid-cols-1 gap-12 max-w-6xl mx-auto">
                    <div className="space-y-8">
                        <div>
                            <p className="text-slate-300 text-lg leading-relaxed mb-6">
                                I&apos;m currently available for full-time and internship opportunities. Let&apos;s discuss how I can
                                help bring your vision to life with modern web technologies.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Badge className="bg-green-900/30 text-green-400 border-green-700/50">Open for Full-time roles</Badge>
                                <Badge className="bg-blue-900/30 text-blue-400 border-blue-700/50">Open to Internships</Badge>
                                <Badge className="bg-purple-900/30 text-purple-400 border-purple-700/50">Open for Freelance</Badge>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {[
                                { icon: Mail, label: "Email", value: "mdh.ug22.ec@nitp.ac.in", color: "from-red-500 to-pink-500" },
                                { icon: Phone, label: "Phone", value: "+91 7480059040", color: "from-green-500 to-emerald-500" },
                                { icon: MapPin, label: "Location", value: "Patna, India", color: "from-blue-500 to-cyan-500" },
                            ].map((contact, index) => (
                                <div key={index} className="flex items-center gap-4 group">
                                    <div
                                        className={`w-12 h-12 bg-gradient-to-r ${contact.color} rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}
                                    >
                                        <contact.icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-slate-400">{contact.label}</div>
                                        <div className="font-semibold text-white">{contact.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/50">
                            <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                                <Clock className="h-4 w-4 text-blue-400" />
                                Response Time
                            </h4>
                            <p className="text-slate-300 text-sm mb-2">
                                I typically respond to messages within <span className="text-green-400 font-semibold">24 hours</span>
                            </p>
                            <p className="text-slate-400 text-xs">For urgent projects, feel free to call directly</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}