import type { AI } from '../data/ai';

interface AICardProps {
  ai: AI;
}

export default function AICard({ ai }: AICardProps) {
  return (
    <a
      href={ai.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ai.name}
      className="group flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm hover:border-primary hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-card-foreground">
          {ai.category}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5 shrink-0 text-primary motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5"
        >
          <path d="M5 19 19 5M6 5h13v13" />
        </svg>
      </div>
      <div>
        <h3 className="mb-2 text-xl font-bold text-card-foreground">{ai.name}</h3>
        <p className="leading-relaxed text-muted-foreground">{ai.description}</p>
      </div>
      <blockquote className="border-l-2 border-primary pl-3 text-sm italic text-card-foreground">
        {ai.utilisation}
      </blockquote>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
        <span>Ajouté par <strong className="text-card-foreground">{ai.author}</strong></span>
        <time dateTime={ai.date_added}>
          {new Date(ai.date_added).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
        </time>
      </div>
    </a>
  );
}
