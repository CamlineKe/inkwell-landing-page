"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Write with Clarity and <span className="text-primary">Confidence</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed text-pretty">
            Inkwell is your AI-powered partner for crafting perfect prose. Eliminate errors, refine your tone, and
            captivate your audience.
          </p>

          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold group"
          >
            Get Started for Free
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Hero Visual */}
        <div className="mt-16 animate-fade-in-up animation-delay-300">
          <div className="relative max-w-4xl mx-auto">
            <img
              src="/minimalist-abstract-technology-blue-digital-data-c.jpg"
              alt="Inkwell AI Writing Assistant Interface"
              className="w-full h-auto rounded-lg shadow-2xl border border-border"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
