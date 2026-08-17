import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";

export function CertificationsSection() {
  return (
    <section className="section-shell !py-12 border-t border-line lg:!py-14" id="certificates">
      <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
        <Reveal>
          <SectionHeading eyebrow="Certificates" title="Credential files, kept concise.">
            <p>The six real certificate PDFs are linked directly from the certificates folder.</p>
          </SectionHeading>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {siteConfig.certificates.map((certificate, index) => (
            <Reveal delay={index * 0.04} key={certificate.href}>
              <article className="border border-line bg-smoke/70 p-4">
                <div className="flex items-start justify-between gap-4 text-[10px] uppercase tracking-[0.18em] text-muted">
                  <span>PDF</span>
                  <span>0{index + 1}</span>
                </div>
                <h3 className="mt-7 font-display text-lg font-normal leading-tight text-paper">
                  {certificate.title}
                </h3>
                <p className="mt-3 break-all text-[11px] leading-5 text-muted">{certificate.fileName}</p>
                <a
                  className="mt-4 inline-flex text-[10px] font-semibold uppercase tracking-[0.16em] text-paper transition-colors duration-300 ease-editorial hover:text-muted"
                  href={certificate.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {certificate.label}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
