"use client";

import * as React from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Send } from "lucide-react";

import { PROFILE } from "@/data/portfolio";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactSection() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Get in Touch
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s build something great together.
              </h2>
              <p className="text-muted-foreground">
                Have a product idea, a founding engineering role, or a design
                system challenge? Drop a note and I&apos;ll reply within 24 hours.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between rounded-xl border border-border/70 bg-card p-4 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Email</div>
                    <div className="font-mono text-sm font-medium">
                      {PROFILE.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Location</div>
                  <div className="text-sm font-medium">
                    {PROFILE.location} · {PROFILE.timezone}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "rounded-full"
                  )}
                >
                  {social.label}
                  <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="border-border/70">
              <CardHeader>
                <CardTitle>Send a message</CardTitle>
                <CardDescription>
                  Tell me a bit about your timeline, goals, and what you&apos;re
                  building.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <div className="flex flex-col items-center justify-center space-y-3 py-10 text-center">
                    <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                    <h3 className="text-lg font-semibold">Message received</h3>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Thanks for reaching out! I&apos;ll get back to you
                      shortly.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSubmitted(false)}
                      className="mt-2 rounded-full"
                    >
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-name"
                          className="text-sm font-medium"
                        >
                          Name
                        </label>
                        <Input
                          id="contact-name"
                          placeholder="Jane Doe"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-email"
                          className="text-sm font-medium"
                        >
                          Email
                        </label>
                        <Input
                          id="contact-email"
                          type="email"
                          placeholder="jane@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-message"
                        className="text-sm font-medium"
                      >
                        Message
                      </label>
                      <Textarea
                        id="contact-message"
                        placeholder="Share a quick overview of your project or role..."
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full rounded-full sm:w-auto">
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
