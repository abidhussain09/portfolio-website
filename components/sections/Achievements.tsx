"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Users, Award, Code, Briefcase, DollarSign, TrendingUp } from "lucide-react"
import { achievements } from "@/lib/data"

export default function Achievements() {
    // Helper function to render icon dynamically
    const getIcon = (iconName: string) => {
        const iconMap: Record<string, any> = {
            Trophy,
            Users,
            Award,
            Code,
            Briefcase,
            DollarSign,
            TrendingUp,
        }
        const IconComponent = iconMap[iconName] || Code
        return <IconComponent className="h-6 w-6" />
    }

    return (
        <section id="achievements" className="py-20 px-4">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                        Achievements & Recognition
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-600 mx-auto rounded-full"></div>
                    <p className="text-slate-400 mt-4 text-lg">Milestones that showcase dedication and excellence</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {achievements.map((achievement, index) => (
                        <Card
                            key={index}
                            className="bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50 transition-all duration-300 group hover:scale-105"
                        >
                            <CardHeader className="pb-4">
                                <div className="flex items-start justify-between mb-4">
                                    <div
                                        className={`w-12 h-12 bg-gradient-to-r ${achievement.category === "Competition"
                                                ? "from-amber-500 to-orange-500"
                                                : achievement.category === "Leadership"
                                                    ? "from-purple-500 to-pink-500"
                                                    : achievement.category === "Development"
                                                        ? "from-blue-500 to-cyan-500"
                                                        : achievement.category === "Business"
                                                            ? "from-green-500 to-emerald-500"
                                                            : achievement.category === "Content"
                                                                ? "from-indigo-500 to-purple-500"
                                                                : "from-slate-500 to-slate-600"
                                            } rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}
                                    >
                                        {getIcon(achievement.iconName)}
                                    </div>
                                    <div className="text-right">
                                        <Badge variant="secondary" className="bg-slate-700/50 text-slate-300 border-slate-600 text-xs">
                                            {achievement.category}
                                        </Badge>
                                        <p className="text-slate-400 text-xs mt-1">{achievement.date}</p>
                                    </div>
                                </div>
                                <CardTitle className="text-lg text-white group-hover:text-blue-400 transition-colors duration-300">
                                    {achievement.title}
                                </CardTitle>
                                <CardDescription className="text-slate-400">{achievement.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-300 text-sm leading-relaxed">{achievement.details}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}