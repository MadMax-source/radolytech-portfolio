'use client';

import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { TiltCard } from '@/components/tilt-card';
import { Globe, Smartphone, Coins, Palette, TrendingUp, Layers3 } from 'lucide-react';

const stats = [
  { value: '50+', label: 'Projects Completed' },
  { value: '25+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' },
  { value: '24/7', label: 'Support & Growth' },
];

const highlights = [
  {
    icon: Globe,
    title: 'Web Development',
    text: 'Building fast, scalable, and responsive websites, dashboards, SaaS platforms, and custom web applications.',
  },
  {
    icon: Coins,
    title: 'Web3 Development',
    text: 'Smart contracts, DeFi platforms, NFT marketplaces, token launches, Telegram bots, and blockchain integrations.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    text: 'Cross-platform mobile applications with modern UI, real-time features, and seamless user experiences.',
  },
  {
    icon: TrendingUp,
    title: 'Web3 Marketing',
    text: 'Community growth, token promotion, social campaigns, engagement strategies, and project visibility.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01 — About"
          title="Building Digital Products That Drive Growth"
          subtitle="I combine technology, design, and marketing to help businesses, startups, and Web3 projects launch, scale, and succeed."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-border bg-card/40 p-8 backdrop-blur">
              <div className="space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  Hi, I'm <strong>RadolyTech</strong>, a multi-disciplinary developer and digital
                  creator specializing in Web Development, Web3 Solutions, Mobile Applications,
                  Graphic Design, UI/UX Design, and Web3 Marketing.
                </p>

                <p>
                  I help startups, businesses, founders, and blockchain projects transform ideas
                  into real-world products. Whether it's launching a decentralized application,
                  building a high-performance website, creating a mobile app, or growing a Web3
                  community, I focus on delivering solutions that create measurable results.
                </p>

                <p>
                  My goal is simple: build products people love, brands people trust, and
                  experiences that drive growth.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-semibold text-primary">{stat.value}</div>

                    <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <TiltCard intensity={8} className="h-full">
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card/40 p-6 backdrop-blur transition-colors hover:border-primary/40">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <item.icon className="size-5" />
                    </span>

                    <h3 className="font-medium">{item.title}</h3>

                    <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
