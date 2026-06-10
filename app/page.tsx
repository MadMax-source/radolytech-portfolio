import { TechBackground } from "@/components/tech-background"
import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { FeaturedProjects } from "@/components/featured-projects"
import { SkillsSection } from "@/components/skills-section"
import { TechStack } from "@/components/tech-stack"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <>
      <TechBackground />
      <SiteNav />
      <main className="relative z-10">
        <Hero />
        <AboutSection />
        <FeaturedProjects />
        <SkillsSection />
        <TechStack />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
