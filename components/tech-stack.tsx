"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { techStack } from "@/lib/data"

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: string[]
  reverse?: boolean
}) {
  const doubled = [...items, ...items]
  return (
    <div className="relative overflow-hidden py-2">
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card/40 px-5 py-3 font-mono text-sm text-muted-foreground backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <span className="size-1.5 rounded-full bg-primary/70" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export function TechStack() {
  const half = Math.ceil(techStack.length / 2)
  const rowA = techStack.slice(0, half)
  const rowB = techStack.slice(half)

  return (
    <section id="stack" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04 — Tech stack"
          title="The technologies behind the work"
          subtitle="Battle-tested tools I reach for to build reliable, modern software."
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
        <div className="flex flex-col gap-2">
          <MarqueeRow items={rowA} />
          <MarqueeRow items={rowB} reverse />
        </div>
      </div>
    </section>
  )
}
