import { Terminal } from "lucide-react"
import { socials } from "@/lib/data"

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <a href="#top" className="flex items-center gap-2 font-mono font-semibold">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Terminal className="size-3.5" />
          </span>
          Radoly<span className="-ml-2 text-primary">Tech</span>
        </a>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} RadolyTech. Built with Next.js.
        </p>

        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <social.icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
