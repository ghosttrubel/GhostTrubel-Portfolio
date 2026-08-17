import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 py-7 text-sm text-muted sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <p className="font-display text-base text-paper">
          {siteConfig.realName} / {siteConfig.brandName}
        </p>
        <p>{siteConfig.positioning.join(" / ")}</p>
      </div>
    </footer>
  );
}
