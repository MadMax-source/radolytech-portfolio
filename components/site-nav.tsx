"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Menu, X, Terminal, Home } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
]

export function SiteNav({ variant = "home" }: { variant?: "home" | "sub" }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const isSub = variant === "sub"
  const logoHref = isSub ? "/" : "#top"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 md:px-6 ${
          scrolled
            ? "border-border bg-card/70 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href={logoHref} className="flex items-center gap-2 font-mono font-semibold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Terminal className="size-4" />
          </span>
          <span className="tracking-tight">
            Radoly<span className="text-primary text-glow">Tech</span>
          </span>
        </a>

        {isSub ? (
          <a href="/" className={cn(buttonVariants({ size: "sm" }), "font-medium")}>
            <Home className="size-4" />
            Back home
          </a>
        ) : (
          <>
            <div className="hidden items-center gap-1 md:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden md:block">
              <a href="#contact" className={cn(buttonVariants({ size: "sm" }), "font-medium")}>
                Let&apos;s talk
              </a>
            </div>

            <button
              className="flex size-9 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </>
        )}
      </nav>

      {!isSub && open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-card/90 p-2 backdrop-blur-xl md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 block rounded-lg bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground"
          >
            Let&apos;s talk
          </a>
        </motion.div>
      )}
    </motion.header>
  )
}
