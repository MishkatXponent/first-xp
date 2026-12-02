"use client";

import * as React from "react";
import { ArrowRight, Check, Copy, MapPin, Sparkles } from "lucide-react";

import { PROFILE } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-border/60 py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,hsl(var(--border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.35)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_70%,transparent_100%)]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="secondary"
                className="gap-2 rounded-full border border-border/80 px-3.5 py-1 text-xs font-medium"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {PROFILE.availability}
              </Badge>

              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE.location}
              </span>
            </div>

            <div className="space-y-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                {PROFILE.role}
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {PROFILE.headline}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {PROFILE.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className={cn(buttonVariants({ size: "lg" }), "rounded-full px-6")}
              >
                Explore Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <Button
                variant="outline"
                size="lg"
                onClick={handleCopyEmail}
                className="rounded-full px-5 font-mono text-xs sm:text-sm"
              >
                {copied ? (
                  <>
                    <Check className="mr-2 h-4 w-4 text-emerald-500" />
                    Copied {PROFILE.email}
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    {PROFILE.email}
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Quick Metrics Bento Card */}
          <Card className="w-full border-border/70 bg-card/70 backdrop-blur-sm lg:w-80 shrink-0">
            <CardContent className="grid grid-cols-2 gap-4 p-5">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-border/60 bg-background/60 p-3.5"
                >
                  <div className="text-2xl font-bold tracking-tight text-foreground">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
