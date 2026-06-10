'use client';

import { useState } from 'react';
import { Mail, Send, MapPin, CheckCircle2 } from 'lucide-react';

import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { TiltCard } from '@/components/tilt-card';
import { Button } from '@/components/ui/button';
import { socials } from '@/lib/data';

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: 'New Portfolio Message',
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.success) {
        setSent(true);
        e.currentTarget.reset();
      }
    } catch (error) {
      console.log('Contact form error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05 — Contact"
          title="Let's build something great"
          subtitle="Have a project in mind or just want to say hi? My inbox is always open."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* LEFT SIDE INFO */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-border bg-card/40 p-8 backdrop-blur">
              <div className="space-y-6">
                <a
                  href="mailto:hello@radolytech.dev"
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Mail className="size-5" />
                  </span>
                  hello@radolytech.dev
                </a>

                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <MapPin className="size-5" />
                  </span>
                  Remote — Worldwide
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">
                  Find me online
                </p>

                <div className="flex flex-wrap gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="flex size-10 items-center justify-center rounded-xl border border-border bg-secondary/40 text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/50 hover:text-primary"
                    >
                      <social.icon className="size-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT SIDE FORM */}
          <Reveal className="lg:col-span-3" delay={0.1}>
            <TiltCard intensity={4}>
              <div className="rounded-2xl border border-border bg-card/40 p-8 backdrop-blur">
                {sent ? (
                  <div className="flex flex-col items-center gap-3 py-12 text-center">
                    <CheckCircle2 className="size-12 text-primary" />
                    <h3 className="text-xl font-medium">Message sent!</h3>
                    <p className="text-sm text-muted-foreground">
                      Thanks for reaching out — I’ll get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* NAME + EMAIL */}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-sm font-medium">
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          required
                          placeholder="Jane Doe"
                          className="rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="jane@example.com"
                          className="rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                        />
                      </div>
                    </div>

                    {/* MESSAGE */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell me about your project..."
                        className="resize-none rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                      />
                    </div>

                    {/* BUTTON */}
                    <Button
                      type="submit"
                      size="lg"
                      className="group font-medium"
                      disabled={loading}
                    >
                      {loading ? 'Sending...' : 'Send message'}
                      <Send className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Button>
                  </form>
                )}
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
