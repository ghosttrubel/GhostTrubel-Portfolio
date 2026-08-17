import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section className="section-shell border-t border-line" id="about">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">About</p>
              <h2 className="mt-3 max-w-3xl text-balance font-display text-2xl font-normal leading-tight text-paper sm:text-3xl lg:text-4xl">
                {siteConfig.about.title}
              </h2>
            </div>
          </Reveal>

          <div className="mt-6 space-y-5 text-sm leading-7 text-muted sm:text-base sm:leading-7">
            {siteConfig.about.paragraphs.map((paragraph, index) => (
              <Reveal delay={index * 0.08} key={paragraph}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.12}>
          <div className="grid gap-3 sm:grid-cols-2 lg:pt-2">
            {siteConfig.about.images.map((image, index) => (
              <div
                className={
                  index === 0
                    ? "relative aspect-[4/5] overflow-hidden border border-line bg-smoke sm:mt-8"
                    : "relative aspect-[4/5] overflow-hidden border border-line bg-smoke"
                }
                key={image.src}
              >
                <Image
                  alt={image.alt}
                  className="object-cover grayscale-[18%]"
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw"
                  src={image.src}
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
