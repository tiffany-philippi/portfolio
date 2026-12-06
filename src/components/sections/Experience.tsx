'use client';
import { scaleBand, scaleTime } from "d3-scale";
import { timeYear } from "d3-time";
import { SectionTitle } from "../ui/SectionTitle";
import { jobs, type Job } from "@/data/jobs";
import { useState } from "react";

const WIDTH = 1100;
const MARGIN = { top: 8, right: 16, bottom: 28, left: 130 };
const ROW_HEIGHT = 32;

export function Experience({ data = jobs }: { data?: Job[] }) {
  const sorted = [...data].sort((a, b) => a.start.getTime() - b.start.getTime());
  const height = MARGIN.top + sorted.length * ROW_HEIGHT + MARGIN.bottom;

  const start = new Date(Math.min(...sorted.map((d) => d.start.getTime())));
  const end = new Date(Math.max(...sorted.map((d) => d.end.getTime())));

  const x = scaleTime()
    .domain([timeYear.floor(start), timeYear.ceil(end)])
    .range([MARGIN.left, WIDTH - MARGIN.right]);

  const y = scaleBand<string>()
    .domain(sorted.map((d) => d.id))
    .range([MARGIN.top, height - MARGIN.bottom])
    .padding(0.35);

  const years = x.ticks(timeYear);
  const formatDate = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format;

  const [activeView, setActiveView] = useState('neoprospecta');

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-section bg-primary-50">
      <div className="mx-auto max-w-content px-gutter">
        <SectionTitle id="experience-title">Where I&apos;ve been</SectionTitle>
        <svg viewBox={`0 0 ${WIDTH} ${height}`} className="h-auto w-full hidden md:block mt-8">
          <g className="text-xs" fill="currentColor" opacity={0.6}>
            {years.map((year) => (
              <g key={year.getFullYear()} transform={`translate(${x(year)},0)`}>
                <line
                  y1={MARGIN.top}
                  y2={height - MARGIN.bottom}
                  stroke="currentColor"
                  strokeOpacity={0.2}
                />
                <text y={height - 8} textAnchor="middle">
                  {year.getFullYear()}
                </text>
              </g>
            ))}
          </g>

          {sorted.map((job) => {
            const x0 = x(job.start);
            const x1 = x(job.end);
            const y0 = y(job.id) ?? 0;
            const barHeight = y.bandwidth();
            const isActive = job.id === activeView;

            return (
              <g
                key={job.id}
                className="group cursor-pointer outline-none"
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`${job.company}, ${job.role}`}
                onClick={() => setActiveView(job.id)}
                onFocus={() => setActiveView(job.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveView(job.id);
                  }
                }}
              >
                <text
                  x={MARGIN.left - 12}
                  y={y0 + barHeight / 2}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className={`text-sm ${isActive ? "fill-primary-700 font-semibold" : "fill-text"}`}
                >
                  {job.company}
                </text>

                <rect
                  x={x0}
                  y={y0}
                  width={Math.max(x1 - x0, 2)}
                  height={barHeight}
                  rx={barHeight / 2}
                  className={`transition-colors ${isActive ? "fill-primary-500" : "fill-primary-200 hover:fill-primary-500/60"}`}
                />

                <rect
                  x={2}
                  y={y0 - 6}
                  width={WIDTH - 4}
                  height={barHeight + 12}
                  rx={12}
                  className="pointer-events-none fill-none stroke-primary-500 stroke-2 opacity-0 group-focus-visible:opacity-100"
                />
              </g>
            );
          })}
        </svg>

        <ul className="mt-8 space-y-2 md:hidden">
          {[...sorted].reverse().map((job) => {
            const isActive = job.id === activeView;
            return (
              <li key={job.id}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveView(job.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors ${isActive
                      ? "border-primary-200 bg-white text-primary-700"
                      : "border-transparent text-text hover:bg-white/60"
                    }`}
                >
                  <span className={isActive ? "font-semibold" : ""}>{job.company}</span>
                  <span className="shrink-0 font-mono text-sm text-text-muted">
                    {job.start.getFullYear()}–{job.end.getFullYear()}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div aria-live="polite" className="mt-8 grid rounded-2xl border border-primary-100 p-6 md:p-8">
          {sorted.map((job) => (
            <div key={job.id}
              className={`col-start-1 row-start-1 ${job.id === activeView ? "visible" : "invisible"}`}>

              <h3 className="text-lg font-semibold">{job.company}</h3>
              <p className="text-text-muted text-sm">{`${job.role} · ${formatDate(job.start)} - ${formatDate(job.end)}`}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5">
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <li key={tech} className="rounded-full bg-white px-3 py-1 text-xs text-text-muted">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section >
  );
}
