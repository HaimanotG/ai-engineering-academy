import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function AcademyMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7", className)}
    >
      <rect width="64" height="64" rx="14" fill="var(--foreground)" />
      <path
        d="M32 13 47 49"
        stroke="var(--background)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M32 13 17 49"
        stroke="var(--background)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M24.5 36.5h15"
        stroke="var(--background)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="32" cy="49" r="3.4" fill="var(--accent)" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      aria-label="AI Engineering Academy home"
    >
      <AcademyMark className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" />
      {compact ? null : (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[13.5px] font-semibold tracking-[-0.01em] text-foreground">
            AI Engineering
          </span>
          <span className="mt-1 text-[9.5px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Academy
          </span>
        </span>
      )}
    </Link>
  );
}
