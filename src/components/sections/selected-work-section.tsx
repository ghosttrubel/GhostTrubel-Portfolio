import { ButtonLink } from "@/components/ui/button-link";
import { ProjectPreview } from "@/components/ui/project-preview";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";

export function SelectedWorkSection() {
  return (
    <section className="section-shell" id="work">
      <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <Reveal>
          <SectionHeading eyebrow="Selected Work" title="Five portfolio projects with distinct visual direction." />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-2xl text-sm leading-7 text-muted lg:ml-auto">
            A focused set of real projects, including ShadowInk as a full project rather than supporting media.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 space-y-10 lg:space-y-14">
        {siteConfig.projects.map((project, index) => (
          <Reveal delay={index * 0.08} key={project.title}>
            <article className="grid gap-6 border-t border-line pt-7 lg:grid-cols-[0.86fr_1.14fr] lg:gap-10 lg:pt-8">
              <ProjectPreview project={project} />

              <div className="flex flex-col justify-between gap-6 py-1">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
                    <span>Project {project.number}</span>
                    <span className="h-px w-7 bg-line" />
                    <span>{project.category}</span>
                  </div>
                  <h3 className="mt-4 max-w-2xl font-display text-2xl font-normal leading-tight text-paper sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li className="border border-line px-2.5 py-1.5 text-[11px] text-muted" key={technology}>
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <ButtonLink disabled={!project.href} href={project.href} variant="secondary">
                    {project.href ? project.hrefLabel : "Project Link Pending"}
                  </ButtonLink>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
