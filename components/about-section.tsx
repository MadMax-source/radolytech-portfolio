"use client"

import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { TiltCard } from "@/components/tilt-card"
import { Code2, Rocket, Layers, Cpu } from "lucide-react"

const stats = [
  { value: "5+", label: "Years building" },
  { value: "40+", label: "Projects shipped" },
  { value: "20+", label: "Happy clients" },
  { value: "∞", label: "Cups of coffee" },
]

const highlights = [
  {
    icon: Code2,
    title: "Clean code",
    text: "Maintainable, typed, and tested codebases that scale.",
  },
  {
    icon: Rocket,
    title: "Performance",
    text: "Sub-second loads with edge rendering and smart caching.",
  },
  {
    icon: Layers,
    title: "Design systems",
    text: "Reusable, accessible components with pixel precision.",
  },
  {
    icon: Cpu,
    title: "Modern stack",
    text: "Always learning and shipping with the latest tools.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01 — About"
          title="Engineer, problem solver, and lifelong learner"
          subtitle="I turn complex problems into elegant, performant products. From the database to the pixel, I care about the whole experience."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-border bg-card/40 p-8 backdrop-blur">
              <div className="space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  Hi, I&apos;m RadolyTech — a software engineer obsessed with
                  building things for the web. I specialize in full-stack
                  development, with a soft spot for delightful frontends and
                  rock-solid backends.
                </p>
                <p>
                  When I&apos;m not shipping features, you&apos;ll find me
                  exploring new frameworks, contributing to open source, or
                  refining my craft one micro-interaction at a time.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-semibold text-primary">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <TiltCard intensity={8} className="h-full">
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card/40 p-6 backdrop-blur transition-colors hover:border-primary/40">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <item.icon className="size-5" />
                    </span>
                    <h3 className="font-medium">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
