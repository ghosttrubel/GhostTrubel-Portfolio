import { MediaStrip } from "@/components/ui/media-strip";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";

export function CapabilitiesSection() {
  return (
    <section className="section-shell border-t border-line" id="capabilities">
      <Reveal>
        <SectionHeading
          eyebrow="Capabilities"
          title="Development, content, and AI-assisted creative workflows."
        />
      </Reveal>

      <div className="mt-9 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {siteConfig.capabilities.map((capability, index) => (
          <Reveal delay={index * 0.06} key={capability.title}>
            <article className="min-h-48 bg-ink p-5 sm:p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                0{index + 1}
              </p>
              <h3 className="mt-7 max-w-xs font-display text-xl font-normal leading-tight text-paper sm:text-2xl">
                {capability.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted">{capability.description}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.12}>
        <div className="mt-9 border-t border-line pt-7">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
              Creative Work Samples
            </p>
            <p className="max-w-xl text-sm leading-6 text-muted">
              Supporting visual work, kept separate from the five project entries above.
            </p>
          </div>
          <MediaStrip items={siteConfig.creativeMedia} />
        </div>
      </Reveal>
    </section>
  );
}
