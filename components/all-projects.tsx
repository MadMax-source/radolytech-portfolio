'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { Reveal } from '@/components/reveal';
import { TiltCard } from '@/components/tilt-card';

import { useProjects } from '@/context/project-context';

export function AllProjects() {
  const { projects, loading } = useProjects();

  if (loading) {
    return (
      <section className="relative px-4 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-muted-foreground">Loading projects...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <Reveal>
            <div>
              <p className="font-mono text-sm text-primary">All projects</p>

              <h1 className="mt-2 text-4xl font-bold md:text-5xl">Complete portfolio of work</h1>

              <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                Every project shipped to production with real users. Explore the full range of
                applications, platforms, and systems I've built.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project._id || project.title} delay={i * 0.05}>
              <TiltCard intensity={9} className="h-full">
                <Link
                  href={`/projects/${project._id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur transition-colors hover:border-primary/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.imageUrl || '/placeholder.svg'}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />

                    <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-border bg-card/70 text-foreground backdrop-blur transition-colors group-hover:border-primary/50 group-hover:text-primary">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="text-lg font-medium">{project.title}</h3>

                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.technologies?.map((tech) => (
                        <span
                          key={tech.id}
                          className="rounded-md border border-border bg-secondary/60 px-2 py-1 font-mono text-xs text-muted-foreground"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">No projects found.</p>
          </div>
        )}

        <Reveal className="mt-16 flex justify-center" delay={0.1}>
          <div className="text-center">
            <p className="text-muted-foreground">Have a project in mind?</p>

            <Link
              href="/#contact"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-transform hover:scale-105"
            >
              Let's collaborate
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
