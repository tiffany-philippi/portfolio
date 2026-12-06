import Image from "next/image";
import { SquareArrowOutUpRight } from "lucide-react";
import { getProjects } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { Project, ProjectStatus } from "@/sanity/types";
import { cn } from "@/lib/cn";
import { SectionTitle } from "../ui/SectionTitle";

const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "in-progress": "In progress",
  "in-design": "In design",
};

export async function SelectedWork() {
  let projects: Project[] = [];
  try {
    projects = await getProjects();
  } catch (error) {
    console.error("Failed to load projects", error);
  }

  return (
    <section id="work" aria-labelledby="work-title" className="py-section">
      <div className="mx-auto max-w-content px-gutter">
        <SectionTitle id="work-title">Apps I wished existed</SectionTitle>

        {projects.length === 0 ? (
          <p className="mt-6 text-text">
            Projects are taking a break. Try again in a moment, or check my{" "}
            <a href="https://github.com/tiffany-philippi" className="text-primary-500 underline underline-offset-4">GitHub</a>.
          </p>
        ) : (
          <div className="mt-12 space-y-24">
            {projects.map((project, index) => {
              const cover = project.coverImage;
              const reverse = index % 2 === 1;

              return (
                <article
                  key={project._id}
                  className="grid items-center gap-8 md:grid-cols-2 md:gap-16"
                >
                  {cover?.asset && (
                    <div
                      className={cn(
                        "flex justify-center rounded-3xl bg-primary-50 p-8 md:p-12",
                        reverse && "md:order-last"
                      )}
                    >
                      <Image
                        src={urlFor(cover).width(1200).url()}
                        alt={cover.alt ?? ""}
                        width={1206}
                        height={2136}
                        sizes="333px"
                        className="h-auto w-auto rounded-2xl shadow-lg max-h-90 md:max-h-120"
                      />
                    </div>
                  )}

                  <div>
                    <p className="flex items-center gap-2 font-mono text-sm text-text">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-2 rounded-full",
                          project.status === "live" ? "bg-success" : "bg-warning"
                        )}
                      />
                      {statusLabel[project.status]}
                    </p>

                    <h3 className="mt-3 text-3xl leading-[1.08] tracking-tight text-primary-900 md:text-4xl">
                      {project.title}
                    </h3>

                    {project.reason && (
                      <p className="mt-4 text-lg text-primary-900">
                        What I missed: {project.reason}
                      </p>
                    )}

                    {project.shortDescription && (
                      <p className="mt-4 max-w-prose text-text">
                        {project.shortDescription}
                      </p>
                    )}

                    {project.stack && project.stack.length > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full bg-primary-50 px-3 py-1 font-mono text-sm text-text-muted"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary-500 underline-offset-4 hover:underline"
                        >
                          Try it live
                          <span className="sr-only">
                            (opens {project.title} in a new tab)
                          </span>
                          <SquareArrowOutUpRight aria-hidden="true" className="size-4" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary-500 underline-offset-4 hover:underline"
                        >
                          See the code
                          <span className="sr-only">
                            (opens {project.title} on GitHub in a new tab)
                          </span>
                          <SquareArrowOutUpRight aria-hidden="true" className="size-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
