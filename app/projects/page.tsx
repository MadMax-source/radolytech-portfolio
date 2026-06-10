import type { Metadata } from 'next';
import { TechBackground } from '@/components/tech-background';
import { SiteNav } from '@/components/site-nav';
import { SiteFooter } from '@/components/site-footer';
import { AllProjects } from '@/components/all-projects';

export const metadata: Metadata = {
  title: 'Projects — RadolyTech',
  description:
    'Explore all projects built by RadolyTech. From real-time analytics to AI assistants, view the complete portfolio of work.',
};

export default function ProjectsPage() {
  return (
    <>
      <TechBackground />
      <SiteNav variant="sub" />
      <main className="relative z-10">
        <AllProjects />
      </main>
      <SiteFooter />
    </>
  );
}
