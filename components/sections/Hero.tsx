"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Coffee, Rocket, GraduationCap, Download, Github, Linkedin, Mail, Briefcase, Users, Trophy, DollarSign, Code } from "lucide-react"
import { statsData } from "@/lib/data"

export default function Hero() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    // Helper to render icons dynamically
    const getStatIcon = (iconName: string) => {
        const iconMap: Record<string, any> = {
            Briefcase,
            Users,
            Trophy,
            DollarSign,
        }
        const IconComponent = iconMap[iconName] || Code
        return <IconComponent className="h-7 w-7 text-white" />
    }

    return (
        <section className="pt-32 pb-20 px-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-slate-900/20"></div>
            <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>

            <div
                className={`container mx-auto text-center relative z-10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
            >
                <div className="mb-8">
                    <div className="relative inline-block mb-8">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-lg opacity-30 animate-pulse"></div>
                        <Image
                            src="https://res.cloudinary.com/dh26dmbg3/image/upload/v1748760015/WhatsApp_Image_2025-06-01_at_12.09.27_23fb2dd1_zjliex.jpg"
                            alt="Profile"
                            width={200}
                            height={200}
                            className="relative rounded-full border-4 border-slate-800 shadow-2xl"
                            priority
                        />
                    </div>

                    <div className="space-y-6 mb-8">
                        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
                            Md Abid Hussain
                        </h1>
                        <div className="flex items-center justify-center space-x-3 text-xl md:text-2xl">
                            <Coffee className="h-6 w-6 text-amber-400" />
                            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold">
                                Full Stack Developer
                            </span>
                            <Rocket className="h-6 w-6 text-blue-400" />
                        </div>
                        <div className="flex items-center justify-center space-x-2 text-slate-400">
                            <GraduationCap className="h-5 w-5" />
                            <span>Final Year undergraduate • NIT Patna</span>
                        </div>
                    </div>

                    <p className="text-lg md:text-xl max-w-4xl mx-auto mb-8 text-slate-300 leading-relaxed">
                        Passionate <span className="text-blue-400 font-semibold">full-stack developer</span> with{" "}
                        <span className="text-purple-400 font-semibold">experience in MERN stack+Next.js</span> and{" "}
                        <span className="text-pink-400 font-semibold">building scalable web applications</span>.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                        <Button
                            size="lg"
                            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 group"
                            asChild
                        >
                            <Link
                                href="https://drive.google.com/file/d/1tkTHgsh_q28gOKHsppAwZxVf5EZQ5cVb/view?usp=drive_link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                                Download Resume
                            </Link>
                        </Button>

                        <div className="flex gap-3">
                            <Button variant="outline" size="icon" className="hover:bg-slate-800 border-slate-700 hover:border-slate-600 bg-transparent" asChild>
                                <Link href="https://github.com/abidhussain09" target="_blank"><Github className="h-4 w-4" /></Link>
                            </Button>
                            <Button variant="outline" size="icon" className="hover:bg-blue-600 border-slate-700 hover:border-blue-500 bg-transparent" asChild>
                                <Link href="https://www.linkedin.com/in/md-abid-hussain09" target="_blank"><Linkedin className="h-4 w-4" /></Link>
                            </Button>
                            <Button variant="outline" size="icon" className="hover:bg-purple-600 border-slate-700 hover:border-purple-500 bg-transparent" asChild>
                                <Link href="mailto:mdh.ug22.ec@nitp.ac.in"><Mail className="h-4 w-4" /></Link>
                            </Button>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                        {statsData.map((stat, index) => (
                            <div key={index} className="text-center group">
                                <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r ${stat.color} rounded-xl mb-3 group-hover:scale-110 transition-transform duration-300`}>
                                    {getStatIcon(stat.iconName)}
                                </div>
                                <div className="text-2xl font-bold text-white">{stat.value}</div>
                                <div className="text-sm text-slate-400">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}