"use client"

import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800/50 z-50 transition-all duration-300">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-lg">A</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                Md Abid Hussain
                            </h1>
                            <p className="text-xs text-slate-400">Full Stack Developer</p>
                        </div>
                    </div>
                    <div className="hidden md:flex space-x-8">
                        {["About", "Freelance", "Projects", "Achievements", "Skills", "Contact"].map((item) => (
                            <Link
                                key={item}
                                href={"#" + item.toLowerCase()}
                                className="relative text-slate-300 hover:text-blue-400 transition-colors duration-200 group"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    )
}