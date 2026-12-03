"use client";

import * as React from "react";
import { ArrowUpRight, Code2, ExternalLink, Layers } from "lucide-react";

import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CardBody,
  CardContainer,
  CardItem,
} from "@/components/ui/3d-card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack",
  "AI & Tools",
  "Design Systems",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = React.useState<
    "All" | ProjectCategory
  >("All");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(
    null
  );

  const filteredProjects = React.useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Selected Work
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Projects
            </h2>
            <p className="max-w-xl text-muted-foreground">
              A selection of products, developer tools, and design systems
              built with a focus on speed, craft, and measurable impact.
            </p>
          </div>

          <Tabs
            value={activeCategory}
            onValueChange={(value) =>
              setActiveCategory(value as "All" | ProjectCategory)
            }
          >
            <TabsList className="flex-wrap h-auto">
              {CATEGORIES.map((category) => (
                <TabsTrigger key={category} value={category} className="text-xs sm:text-sm">
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <CardContainer
              key={project.id}
              containerClassName="py-0 w-full h-full"
              className="w-full h-full"
            >
              <CardBody
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group/card relative flex h-full w-full cursor-pointer flex-col justify-between rounded-xl border border-border/70 bg-card p-6 text-card-foreground transition-shadow duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:shadow-emerald-500/[0.1]"
              >
                <div className="space-y-4">
                  {/* Visual header strip */}
                  <CardItem
                    translateZ={60}
                    className={`relative h-36 w-full overflow-hidden rounded-xl border border-border/60 bg-gradient-to-br ${project.accent} p-5 transition-shadow duration-200 group-hover/card:shadow-xl`}
                  >
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="font-mono text-xs">
                        {project.category}
                      </Badge>
                      <span className="font-mono text-xs text-muted-foreground">
                        {project.year}
                      </span>
                    </div>

                    <div className="mt-6 flex items-center gap-2 text-muted-foreground/80">
                      <Layers className="h-5 w-5 shrink-0" />
                      <span className="truncate font-mono text-xs">
                        {project.tagline}
                      </span>
                    </div>
                  </CardItem>

                  <CardItem
                    translateZ={50}
                    className="flex w-full items-start justify-between gap-2"
                  >
                    <h3 className="font-heading text-xl font-semibold leading-snug transition-colors group-hover/card:text-primary">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-primary" />
                  </CardItem>

                  <CardItem
                    as="p"
                    translateZ={40}
                    className="line-clamp-2 w-full text-sm leading-relaxed text-muted-foreground"
                  >
                    {project.description}
                  </CardItem>

                  <CardItem translateZ={30} className="flex w-full flex-wrap gap-1.5">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-foreground"
                      >
                        {metric}
                      </span>
                    ))}
                  </CardItem>
                </div>

                <CardItem
                  translateZ={20}
                  className="mt-6 flex w-full flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-4"
                >
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-[11px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardItem>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="font-mono text-xs">
                  {selectedProject.category}
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  {selectedProject.year}
                </span>
              </div>
              <DialogTitle className="pt-2 text-2xl">
                {selectedProject.title}
              </DialogTitle>
              <DialogDescription className="text-base">
                {selectedProject.tagline}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 pt-2">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-3 gap-3">
                {selectedProject.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="rounded-lg border border-border/70 bg-muted/40 p-3 text-center font-mono text-xs font-medium"
                  >
                    {metric}
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold">Key Highlights</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(buttonVariants(), "rounded-full")}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Preview
                </a>
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "rounded-full"
                  )}
                >
                  <Code2 className="mr-2 h-4 w-4" />
                  Source Code
                </a>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
