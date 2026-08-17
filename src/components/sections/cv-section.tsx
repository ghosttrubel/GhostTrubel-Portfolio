import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

export function CvSection() {
  const cv = siteConfig.cv;
  const hasCv = Boolean(cv.href);

  return (
    <section className="section-shell !py-12 border-t border-line lg:!py-14" id="cv">
      <Reveal>
        <div className="grid gap-5 border border-line bg-smoke/65 p-5 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">CV</p>
            <h2 className="mt-3 font-display text-xl font-normal leading-tight text-paper sm:text-2xl">
              David Oreoluwa O. CV
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              View the PDF in the browser where supported, or download the same file directly.
            </p>
            <p className="mt-2 break-all text-[11px] leading-5 text-muted/80">{cv.fileName}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <ButtonLink disabled={!hasCv} href={cv.href} target="_blank" variant="primary">
              View CV
            </ButtonLink>
            <ButtonLink disabled={!hasCv} download={cv.fileName} href={cv.href} variant="secondary">
              Download CV
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
