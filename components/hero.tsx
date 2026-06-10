'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, FileText, Sparkles } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { socials } from '@/lib/data';
import { cn } from '@/lib/utils';

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-screen items-center justify-center px-4 pt-28 pb-16"
    >
      <motion.div
        style={{ y: yText, opacity }}
        className="mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <Sparkles className="size-3.5 text-primary" />
          Available for freelance projects & collaborations
        </motion.span>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-mono text-sm text-primary text-glow"
        >
          {'<hello world />'}
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          Hi, I&apos;m <span className="text-gradient">RadolyTech</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground"
        >
          I help businesses, startups, and Web3 projects grow through modern web applications,
          blockchain solutions, mobile apps, strategic Web3 marketing, and high-impact visual
          design. From concept to deployment, I build products that are fast, scalable, and
          user-focused.
        </motion.p>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 flex flex-wrap justify-center gap-3"
        >
          {[
            'Web Development',
            'Web3 Development',
            'Mobile App Development',
            'Web3 Marketing',
            'Graphic Design',
            'UI/UX Design',
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-border bg-card/50 px-4 py-2 text-sm text-muted-foreground backdrop-blur"
            >
              {skill}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className={cn(buttonVariants({ size: 'lg' }), 'group h-11 px-6 text-sm font-medium')}
          >
            View My Projects
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>

          {/* CV VIEW BUTTON */}
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({
                size: 'lg',
                variant: 'outline',
              }),
              'h-11 px-6 text-sm font-medium',
            )}
          >
            <FileText className="size-4" />
            View Resume
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex items-center gap-3"
        >
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className="flex size-11 items-center justify-center rounded-xl border border-border bg-card/40 text-muted-foreground backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/50 hover:text-primary"
            >
              <social.icon className="size-5" />
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
