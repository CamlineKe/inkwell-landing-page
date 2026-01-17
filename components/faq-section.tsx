"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does Inkwell's AI writing assistance work?",
    answer:
      "Inkwell uses advanced natural language processing to analyze your writing in real-time. It provides suggestions for grammar, style, tone, and clarity while learning from your preferences to offer increasingly personalized recommendations.",
  },
  {
    question: "Is my writing data secure and private?",
    answer:
      "Absolutely. We use enterprise-grade encryption to protect your data both in transit and at rest. Your writing remains private and is never used to train our AI models without your explicit consent. You can delete your data at any time.",
  },
  {
    question: "Can I use Inkwell for different types of writing?",
    answer:
      "Yes! Inkwell adapts to various writing styles including academic papers, business communications, creative writing, marketing copy, and more. You can set custom tone profiles for different audiences and contexts.",
  },
  {
    question: "What's included in the free plan?",
    answer:
      "The free plan includes 5,000 words per month, basic grammar checking, simple tone suggestions, and email support. It's perfect for trying out Inkwell and light writing tasks.",
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer:
      "Yes, you can cancel your subscription at any time from your account settings. If you cancel, you'll continue to have access to Pro features until the end of your current billing period, then automatically switch to the free plan.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground">Everything you need to know about Inkwell and how it works.</p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border rounded-lg px-6 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
