'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';

import { GithubIcon } from '@/components/brand-icons';
import { Reveal } from '@/components/reveal';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import type { Project } from '@/context/project-context';

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Reveal>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to all projects
          </Link>
        </Reveal>

        {/* Hero */}
        <Reveal className="mt-8">
          <div>
            <h1 className="text-4xl font-bold md:text-5xl">{project.title}</h1>

            <p className="mt-4 text-lg text-muted-foreground">{project.longDescription}</p>
          </div>
        </Reveal>

        {/* Category */}
        <Reveal className="mt-6" delay={0.1}>
          <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
            {project.category}
          </span>
        </Reveal>

        {/* Hero Image */}
        <Reveal className="mt-12" delay={0.2}>
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-border">
            <Image
              src={project.imageUrl || '/placeholder.svg'}
              alt={project.title}
              fill
              priority
              className="object-cover"
            />
          </div>
        </Reveal>

        {/* Project Links */}
        <Reveal className="mt-8 flex flex-wrap gap-4" delay={0.3}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'default' }), 'gap-2')}
            >
              Live Demo
              <ExternalLink className="size-4" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'outline' }), 'gap-2')}
            >
              Source Code
              <GithubIcon className="size-4" />
            </a>
          )}
        </Reveal>

        {/* Project Info */}
        <Reveal className="mt-16" delay={0.4}>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-border p-5">
              <h3 className="font-semibold">Role</h3>
              <p className="mt-2 text-sm text-muted-foreground">{project.role}</p>
            </div>

            <div className="rounded-xl border border-border p-5">
              <h3 className="font-semibold">Duration</h3>
              <p className="mt-2 text-sm text-muted-foreground">{project.duration}</p>
            </div>

            <div className="rounded-xl border border-border p-5">
              <h3 className="font-semibold">Category</h3>
              <p className="mt-2 text-sm text-muted-foreground">{project.category}</p>
            </div>
          </div>
        </Reveal>

        {/* Features */}
        <Reveal className="mt-16" delay={0.5}>
          <div>
            <h2 className="text-2xl font-bold">Key Features</h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {project.features.map((feature, index) => (
                <div
                  key={feature.id || index}
                  className="flex gap-3 rounded-lg border border-border bg-card/40 p-4"
                >
                  <div className="flex size-6 items-center justify-center rounded bg-primary/15 text-primary">
                    {index + 1}
                  </div>

                  <p className="text-sm">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Challenges */}
        <Reveal className="mt-16" delay={0.6}>
          <div>
            <h2 className="text-2xl font-bold">Challenges Solved</h2>

            <div className="mt-6 rounded-xl border border-border bg-card/30 p-6">
              <p className="leading-relaxed text-muted-foreground">{project.challenges}</p>
            </div>
          </div>
        </Reveal>

        {/* Tech Stack */}
        <Reveal className="mt-16" delay={0.7}>
          <div>
            <h2 className="text-2xl font-bold">Technology Stack</h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Technologies used to build this project
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech.id}
                  className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 font-mono text-sm text-primary"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal
          className="mt-16 rounded-2xl border border-border bg-card/40 p-8 text-center"
          delay={0.8}
        >
          <h2 className="text-2xl font-bold">Interested in working together?</h2>

          <p className="mt-2 text-muted-foreground">
            Let's discuss how I can help bring your vision to life.
          </p>

          <Link href="/#contact" className={cn(buttonVariants(), 'mt-6 inline-flex')}>
            Get in Touch
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
