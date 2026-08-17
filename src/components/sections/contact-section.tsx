import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

export function ContactSection() {
  return (
    <section className="section-shell border-t border-line" id="contact">
      <div className="grid gap-9 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">Contact</p>
            <h2 className="mt-3 max-w-3xl text-balance font-display text-2xl font-normal leading-tight text-paper sm:text-3xl lg:text-4xl">
              Available for focused digital work.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="space-y-6">
            <p className="max-w-2xl text-sm leading-7 text-muted">
              For collaborations, employment opportunities, social media work, or AI video projects,
              reach me through the details below.
            </p>

            <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {siteConfig.contact.map((item) => (
                <div className="bg-ink p-4" key={item.label}>
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm text-paper">{item.value}</p>
                </div>
              ))}
            </div>

            <ButtonLink href="https://wa.me/2348169211972?text=Hello%20David%2C%20I%27d%20like%20to%20discuss%20a%20professional%20opportunity%20with%20you." target="_blank">
              Contact on WhatsApp
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
