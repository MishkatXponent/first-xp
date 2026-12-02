import { Briefcase, Wrench } from "lucide-react";

import { EXPERIENCES, SKILL_GROUPS } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-border/60 bg-muted/20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Experience Timeline */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <Briefcase className="h-3.5 w-3.5" />
                Career
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Experience
              </h2>
            </div>

            <div className="relative space-y-8 border-l border-border pl-6">
              {EXPERIENCES.map((exp) => (
                <div key={`${exp.company}-${exp.period}`} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold">{exp.role}</h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-muted-foreground">
                      {exp.company} · {exp.location}
                    </p>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {exp.summary}
                    </p>

                    <ul className="space-y-1.5 pt-1 text-sm text-muted-foreground">
                      {exp.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex items-start gap-2.5"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.stack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-[11px]"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Stack */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <Wrench className="h-3.5 w-3.5" />
                Capabilities
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Tech Stack
              </h2>
            </div>

            <div className="space-y-4">
              {SKILL_GROUPS.map((group) => (
                <Card key={group.title} className="border-border/70">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">{group.title}</CardTitle>
                    <CardDescription className="text-xs">
                      {group.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="rounded-md px-2.5 py-0.5 text-xs font-normal"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
