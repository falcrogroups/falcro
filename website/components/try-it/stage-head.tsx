import type { ReactNode } from "react";

/* The top of each stage: optional service tag (used in #try to tie each stage to Falcro's offerings),
   its number and name, then what the customer or owner sees there. */
export function StageHead({ n, name, tag, children }: { n: number; name: string; tag?: string; children: ReactNode }) {
  return (
    <div>
      {tag ? (
        <div className="mb-3 flex items-center gap-2.5">
          <span aria-hidden="true" className="h-px w-6 bg-champagne" />
          <span className="font-sans text-[0.74rem] font-medium tracking-[0.08em] text-champagne-ink uppercase">
            {tag}
          </span>
        </div>
      ) : null}
      <h3 className="flex items-center gap-3 text-[clamp(1.3rem,2vw,1.6rem)] leading-[1.18] tracking-[-0.025em] text-ink">
        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-champagne/85 font-mono text-[0.8rem] font-medium tracking-normal text-champagne-ink tabular">
          {n}
        </span>
        {name}
      </h3>
      <p className="mt-2.5 max-w-[54ch] text-[1rem] leading-snug text-ink-soft">{children}</p>
    </div>
  );
}

/* Says what the picture below it is, so nobody takes a sample for a real search result or a finished project.
   Default tone is preserved verbatim for components/services.tsx; #try uses tone="editorial". */
export function SampleNote({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "editorial" }) {
  if (tone === "editorial") {
    return (
      <figcaption className="mb-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[0.82rem] leading-snug text-slate">
        <span className="inline-block rounded-[4px] border border-line-strong bg-raised px-1.5 py-0.5 font-sans text-[0.6875rem] font-semibold tracking-[0.06em] text-champagne-ink uppercase">
          Sample
        </span>
        <span className="min-w-0 flex-1">{children}</span>
      </figcaption>
    );
  }
  return (
    <figcaption className="mb-3 text-[0.85rem] leading-snug text-slate">
      <span className="mr-2 inline-block rounded-full bg-champagne-wash px-2 py-0.5 font-medium text-ink">Sample</span>
      {children}
    </figcaption>
  );
}
