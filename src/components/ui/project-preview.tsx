import Image from "next/image";
import type { Project } from "@/types/site";

type ProjectPreviewProps = {
  project: Project;
};

export function ProjectPreview({ project }: ProjectPreviewProps) {
  return (
    <div className="group relative aspect-[4/3] overflow-hidden border border-line bg-smoke">
      {project.previewImage ? (
        <Image
          alt={`${project.title} preview`}
          className="object-cover transition duration-700 ease-editorial group-hover:scale-[1.025]"
          fill
          priority={project.number === "01"}
          sizes="(min-width: 1024px) 42vw, 100vw"
          src={project.previewImage}
        />
      ) : (
        <div className="flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted">
            <span>{project.number}</span>
            <span>Preview</span>
          </div>
          <p className="max-w-sm font-display text-xl font-normal leading-tight text-paper sm:text-2xl">
            {project.title}
          </p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/85 to-transparent p-4 text-[10px] uppercase tracking-[0.16em] text-paper sm:p-5">
        <span>{project.number}</span>
        <span>{project.category}</span>
      </div>
    </div>
  );
}
