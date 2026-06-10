"use client"

import { useEffect, useRef } from "react"

type Particle = {
  x: number
  y: number
  z: number
  baseZ: number
}

// Floating tech keywords that drift through 3D space behind the content.
const FLOATING_WORDS = [
  "{ }",
  "</>",
  "const",
  "async",
  "return",
  "React",
  "TypeScript",
  "Next.js",
  "GraphQL",
  "Docker",
  "AWS",
  "0x1F",
  "git push",
  "npm run",
  "=>",
  "useState",
  "Edge",
  "Node.js",
  "===",
  "Rust",
  "01001",
  "Postgres",
]

export function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let words: {
      text: string
      x: number
      y: number
      z: number
      speed: number
      size: number
    }[] = []
    let animationId = 0
    let t = 0

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const focal = 320

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    const palette = () => {
      const styles = getComputedStyle(document.documentElement)
      return {
        primary:
          styles.getPropertyValue("--primary").trim() || "oklch(0.82 0.15 192)",
        accent:
          styles.getPropertyValue("--accent").trim() || "oklch(0.64 0.18 255)",
      }
    }

    let colors = palette()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      colors = palette()

      const count = Math.min(140, Math.floor((width * height) / 11000))
      particles = Array.from({ length: count }, () => {
        const z = Math.random() * focal
        return { x: (Math.random() - 0.5) * width * 1.6, y: (Math.random() - 0.5) * height * 1.6, z, baseZ: z }
      })

      const wordCount = Math.min(FLOATING_WORDS.length, Math.max(8, Math.floor(width / 90)))
      words = Array.from({ length: wordCount }, (_, i) => {
        const z = Math.random() * focal
        return {
          text: FLOATING_WORDS[i % FLOATING_WORDS.length],
          x: (Math.random() - 0.5) * width * 1.8,
          y: (Math.random() - 0.5) * height * 1.8,
          z,
          speed: 0.25 + Math.random() * 0.55,
          size: 14 + Math.random() * 22,
        }
      })
    }

    const project = (x: number, y: number, z: number) => {
      const scale = focal / (focal + z)
      return {
        sx: width / 2 + (x + mouse.x * 40) * scale,
        sy: height / 2 + (y + mouse.y * 40) * scale,
        scale,
      }
    }

    const draw = () => {
      t += 1
      // smooth mouse parallax
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05

      ctx.clearRect(0, 0, width, height)

      // ---- floating particles (depth field) ----
      const projected = particles.map((p) => {
        p.z -= 0.35
        if (p.z < 1) {
          p.z = focal
          p.x = (Math.random() - 0.5) * width * 1.6
          p.y = (Math.random() - 0.5) * height * 1.6
        }
        const pr = project(p.x, p.y, p.z)
        return { ...pr, z: p.z }
      })

      // connections between nearby projected particles
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i]
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j]
          const dx = a.sx - b.sx
          const dy = a.sy - b.sy
          const dist = Math.hypot(dx, dy)
          if (dist < 120) {
            const depth = (a.scale + b.scale) / 2
            ctx.strokeStyle = colors.primary
            ctx.globalAlpha = (1 - dist / 120) * 0.16 * depth
            ctx.lineWidth = depth
            ctx.beginPath()
            ctx.moveTo(a.sx, a.sy)
            ctx.lineTo(b.sx, b.sy)
            ctx.stroke()
          }
        }
      }

      // particle dots
      for (const p of projected) {
        ctx.fillStyle = colors.primary
        ctx.globalAlpha = Math.min(1, p.scale) * 0.9
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, Math.max(0.6, p.scale * 2.6), 0, Math.PI * 2)
        ctx.fill()
      }

      // ---- floating 3D text ----
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      for (const w of words) {
        w.z -= w.speed
        if (w.z < 1) {
          w.z = focal
          w.x = (Math.random() - 0.5) * width * 1.8
          w.y = (Math.random() - 0.5) * height * 1.8
        }
        const pr = project(w.x, w.y, w.z)
        const fontSize = w.size * pr.scale
        if (fontSize < 4) continue
        ctx.font = `600 ${fontSize}px var(--font-geist-mono, monospace)`
        ctx.fillStyle = w.text.length <= 3 ? colors.accent : colors.primary
        ctx.globalAlpha = pr.scale * 0.85
        ctx.fillText(w.text, pr.sx, pr.sy)
      }

      ctx.globalAlpha = 1
      if (!prefersReduced) {
        animationId = requestAnimationFrame(draw)
      }
    }

    const handleMouse = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }

    resize()
    draw()
    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", handleMouse)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouse)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* base color wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, color-mix(in oklch, var(--accent) 22%, var(--background)) 0%, var(--background) 55%), var(--background)",
        }}
        aria-hidden="true"
      />

      {/* drifting aurora glow blobs */}
      <div
        className="aurora animate-float-slow absolute left-[5%] top-[2%] h-[60vh] w-[60vh] rounded-full opacity-100"
        aria-hidden="true"
      />
      <div
        className="aurora animate-float-slower absolute right-[2%] top-[15%] h-[55vh] w-[55vh] rounded-full opacity-95"
        aria-hidden="true"
      />
      <div
        className="aurora animate-pulse-glow absolute bottom-[5%] left-[35%] h-[50vh] w-[50vh] rounded-full opacity-90"
        aria-hidden="true"
      />

      {/* perspective grid floor */}
      <div
        className="grid-bg absolute inset-x-0 bottom-0 h-[55vh] opacity-40"
        style={{
          transform: "perspective(420px) rotateX(62deg)",
          transformOrigin: "bottom",
          maskImage: "linear-gradient(to top, black, transparent)",
          WebkitMaskImage: "linear-gradient(to top, black, transparent)",
        }}
        aria-hidden="true"
      />

      {/* particles + floating text */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* subtle vignette to keep content readable without hiding the scene */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_55%,color-mix(in_oklch,var(--background)_55%,transparent)_100%)]"
        aria-hidden="true"
      />
    </div>
  )
}
