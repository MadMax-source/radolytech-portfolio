'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { TiltCard } from '@/components/tilt-card';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { useProjects } from '@/context/project-context';

export function FeaturedProjects() {
  const { projects, loading } = useProjects();

  const displayedProjects = projects.slice(0, 6);

  return (
    <section id="projects" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            index="02 — Projects"
            title="Selected work"
            subtitle="A few projects I'm proud of. Each one shipped to production with real users."
          />
        </div>

        {loading ? (
          <div className="mt-10 text-center text-muted-foreground">Loading projects...</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {displayedProjects.map((project, i) => (
              <Reveal key={project._id || project.title} delay={i * 0.1}>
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
                        sizes="(max-width: 768px) 100vw, 33vw"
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
                        {project.technologies?.slice(0, 4).map((tech) => (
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
        )}

        <Reveal className="mt-12 flex justify-center" delay={0.1}>
          <Link
            href="/projects"
            className={cn(
              buttonVariants({
                size: 'lg',
                variant: 'outline',
              }),
              'group h-11 px-6 text-sm font-medium',
            )}
          >
            View all projects
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
