import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const video = siteConfig.hero.video;

  return (
    <section className="relative isolate min-h-[calc(100svh-84px)] overflow-hidden border-b border-line" id="top">
      <video
        aria-label={video.label}
        autoPlay
        className="absolute inset-0 -z-30 h-full w-full object-cover opacity-82 mix-blend-luminosity brightness-[0.38] contrast-110 saturate-[0.55] sm:opacity-78 sm:brightness-[0.34] lg:brightness-[0.3]"
        disablePictureInPicture
        loop
        muted
        playsInline
        poster={video.poster}
        preload="metadata"
      >
        <source src={video.src} type="video/mp4" />
      </video>

      <div className="absolute inset-0 -z-20 bg-black/64" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_38%),linear-gradient(90deg,rgba(0,0,0,0.86)_0%,rgba(0,0,0,0.58)_46%,rgba(0,0,0,0.8)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

      <div className="section-shell flex min-h-[calc(100svh-84px)] items-center py-20 sm:py-24 lg:py-28">
        <div className="relative z-10 max-w-2xl rounded-none border border-white/10 bg-black/22 p-5 backdrop-blur-md sm:p-6 lg:p-7">
          <Reveal>
            <p className="max-w-2xl text-[10px] font-medium uppercase tracking-[0.22em] text-paper/70">
              {siteConfig.hero.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-2xl text-balance font-display text-3xl font-normal leading-[1.12] text-paper sm:text-4xl lg:text-5xl">
              {siteConfig.hero.title}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-sm leading-7 text-paper/76 sm:text-base sm:leading-7">
              {siteConfig.hero.introduction}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <ul className="mt-7 flex max-w-2xl flex-wrap gap-2">
              {siteConfig.hero.roles.map((role) => (
                <li
                  className="border border-paper/12 bg-white/5 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-paper/72 backdrop-blur-sm"
                  key={role}
                >
                  {role}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {siteConfig.hero.actions.map((action) => (
                <ButtonLink href={action.href} key={action.href} variant={action.variant}>
                  {action.label}
                </ButtonLink>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
