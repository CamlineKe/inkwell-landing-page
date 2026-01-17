"use client"

import { Card, CardContent } from "@/components/ui/card"
import { BrainCircuit, Sparkles, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: BrainCircuit,
    title: "Intelligent Suggestions",
    description: "Get AI-powered recommendations to improve clarity, flow, and impact in your writing.",
  },
  {
    icon: Sparkles,
    title: "Tone Adjustment",
    description: "Effortlessly adapt your writing style for different audiences and contexts.",
  },
  {
    icon: ShieldCheck,
    title: "Grammar & Style",
    description: "Catch errors and enhance your writing with advanced grammar and style checking.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Powerful Features for Better Writing</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to elevate your writing and communicate with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="border-border hover:shadow-lg transition-all duration-300 animate-fade-in-up group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
