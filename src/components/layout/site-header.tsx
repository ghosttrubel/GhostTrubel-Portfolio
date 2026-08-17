import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/data/site";

export function SiteHeader() {
  const navItems = siteConfig.navItems.filter((item) => item.href !== "#cv");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/88 backdrop-blur-md">
      <div className="mx-auto w-full max-w-7xl px-5 py-3.5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-5">
          <a className="leading-none text-paper" href="#top" aria-label="GhostTrubel portfolio home">
            <span className="block font-display text-lg">{siteConfig.brandName}</span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
              {siteConfig.realName}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                className="text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors duration-300 ease-editorial hover:text-paper"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href="#cv" variant="secondary">
              CV
            </ButtonLink>
          </div>

          <a
            className="border border-line px-3.5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-paper transition-colors duration-300 ease-editorial hover:border-paper hover:bg-paper hover:text-ink lg:hidden"
            href="#cv"
          >
            CV
          </a>
        </div>

        <nav aria-label="Mobile navigation" className="mt-4 flex gap-5 overflow-x-auto pb-1 lg:hidden">
          {navItems.map((item) => (
            <a
              className="shrink-0 text-xs font-medium uppercase tracking-[0.18em] text-muted"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
