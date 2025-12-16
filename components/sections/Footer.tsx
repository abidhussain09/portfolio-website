"use client"

import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"

export default function Footer() {
    return (
        <footer className="py-12 px-4 bg-slate-900 border-t border-slate-800">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center space-x-3 mb-4 md:mb-0">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-lg">A</span>
                        </div>
                        <div>
                            <span className="text-xl font-bold text-white">Md Abid Hussain</span>
                            <p className="text-xs text-slate-400">Full Stack Developer</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-6">
                        <Link
                            href="https://github.com/abidhussain09"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-blue-400 transition-colors duration-300"
                        >
                            <Github className="h-5 w-5" />
                        </Link>
                        <Link
                            href="https://www.linkedin.com/in/md-abid-hussain09"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-blue-400 transition-colors duration-300"
                        >
                            <Linkedin className="h-5 w-5" />
                        </Link>
                        <Link
                            href="mailto:mdh.ug22.ec@nitp.ac.in"
                            className="text-slate-400 hover:text-purple-400 transition-colors duration-300"
                        >
                            <Mail className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
                <div className="border-t border-slate-800 mt-8 pt-8 text-center">
                    <p className="text-slate-400 text-sm">© {new Date().getFullYear()} Md Abid Hussain.</p>
                    <p className="text-slate-500 text-xs mt-2">
                        Available for Full-time roles, Internship opportunities or freelance projects.
                    </p>
                </div>
            </div>
        </footer>
    )
}