import Image from "next/image";
import type { MediaAsset } from "@/types/site";

type MediaStripProps = {
  items: MediaAsset[];
};

export function MediaStrip({ items }: MediaStripProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((item, index) => (
        <div
          className="relative aspect-[4/5] overflow-hidden border border-line bg-smoke lg:aspect-[3/4]"
          key={`${item.src}-${index}`}
        >
          <Image
            alt={item.alt}
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 100vw"
            src={item.src}
          />
        </div>
      ))}
    </div>
  );
}
