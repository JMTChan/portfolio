'use client';

import { ArrowUpRight, ImageOff, FlaskConical } from 'lucide-react';
import { BASE_PATH, type Project } from '@/lib/portfolio-data';

type Kind = 'work' | 'hobby';

/**
 * Decide a balanced layout from the item count.
 * - `wantLead` always pulls the first item out as a large feature.
 * - Otherwise only "awkward" odd counts (5, 7, 11…) do, so the remainder
 *   divides evenly — no orphaned last row.
 * Everything collapses to one column on mobile (grid-cols-1 base).
 */
function layoutFor(n: number, wantLead: boolean): { lead: boolean; grid: string } {
  const lead = wantLead || n <= 1 || (n % 3 !== 0 && n % 2 !== 0);
  const rest = lead ? n - 1 : n;
  return { lead, grid: rest % 3 === 0 ? 'md:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2' };
}

function Placeholder({ kind }: { kind: Kind }) {
  const Icon = kind === 'hobby' ? FlaskConical : ImageOff;
  return (
    <div className="flex h-full w-full items-center justify-center bg-surface-2">
      <Icon className="h-12 w-12 text-subtle" strokeWidth={1.5} />
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      {tags.map((t) => (
        <span key={t} className="font-mono text-xs text-subtle">
          {t}
        </span>
      ))}
    </div>
  );
}

function Category({ children }: { children: string }) {
  return (
    <p className="font-mono text-xs uppercase tracking-wide text-subtle">{children}</p>
  );
}

function LinkRow({ project, kind }: { project: Project; kind: Kind }) {
  if (project.url) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
      >
        {kind === 'hobby' ? 'View project' : 'Visit site'}
        <ArrowUpRight className="h-4 w-4" />
      </a>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-subtle">
      {project.linkNote ?? (kind === 'hobby' ? 'Work in progress' : 'Private repository')}
    </span>
  );
}

/* Large split card used when a section has a single item or a lead feature. */
function FeatureCard({ project, kind }: { project: Project; kind: Kind }) {
  const imgSrc = project.image ? `${BASE_PATH}${project.image}` : null;
  return (
    <article className="group grid overflow-hidden rounded border border-border bg-surface transition-colors duration-300 ease-editorial hover:border-border-strong md:grid-cols-2">
      <div className="relative min-h-[220px] overflow-hidden md:min-h-[360px]">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
          />
        ) : (
          <Placeholder kind={kind} />
        )}
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 md:p-8">
        <Category>{project.category}</Category>
        <h3 className="font-serif text-2xl font-semibold text-foreground md:text-3xl">{project.title}</h3>
        <p className="max-w-[55ch] text-base leading-relaxed text-muted">{project.blurb}</p>
        <Tags tags={project.tags} />
        <div className="pt-1">
          <LinkRow project={project} kind={kind} />
        </div>
      </div>
    </article>
  );
}

/* Standard stacked card used inside the responsive grid. */
function GridCard({ project, kind }: { project: Project; kind: Kind }) {
  const imgSrc = project.image ? `${BASE_PATH}${project.image}` : null;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded border border-border bg-surface transition-colors duration-300 ease-editorial hover:border-border-strong">
      <div className="relative aspect-[16/10] overflow-hidden">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
          />
        ) : (
          <Placeholder kind={kind} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Category>{project.category}</Category>
        <h3 className="mt-2 font-serif text-xl font-semibold text-foreground">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.blurb}</p>
        <div className="mt-4 border-t border-border pt-4">
          <Tags tags={project.tags} />
        </div>
        <div className="mt-4">
          <LinkRow project={project} kind={kind} />
        </div>
      </div>
    </article>
  );
}

export default function WorkGrid({
  items,
  kind = 'work',
  lead: wantLead = false,
  compact = false,
}: {
  items: Project[];
  kind?: Kind;
  /** show the first item as a large feature card */
  lead?: boolean;
  /** smaller cards, up to four in a row, with no feature card */
  compact?: boolean;
}) {
  if (items.length === 0) return null;

  const { lead, grid } = compact
    ? { lead: false, grid: 'sm:grid-cols-2 lg:grid-cols-4' }
    : layoutFor(items.length, wantLead);
  const leadItem = lead ? items[0] : null;
  const rest = lead ? items.slice(1) : items;

  return (
    <div className="space-y-6">
      {leadItem && <FeatureCard project={leadItem} kind={kind} />}
      {rest.length > 0 && (
        <div className={`grid grid-cols-1 gap-6 sm:auto-rows-fr ${grid}`}>
          {rest.map((p) => (
            <GridCard key={p.slug} project={p} kind={kind} />
          ))}
        </div>
      )}
    </div>
  );
}
