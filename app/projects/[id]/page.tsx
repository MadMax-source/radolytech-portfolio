import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import { TechBackground } from '@/components/tech-background';
import { SiteNav } from '@/components/site-nav';
import { SiteFooter } from '@/components/site-footer';
import { ProjectDetail } from '@/components/project-detail';

async function getProject(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/projects/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) return null;

  const data = await res.json();

  return data.data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const project = await getProject(id);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — RadolyTech`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <TechBackground />

      <SiteNav variant="sub" />

      <main className="relative z-10">
        <ProjectDetail project={project} />
      </main>

      <SiteFooter />
    </>
  );
}
