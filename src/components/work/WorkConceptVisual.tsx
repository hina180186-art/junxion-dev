interface WorkConceptVisualProps {
  id: string;
  compact?: boolean;
}

export function WorkConceptVisual({ id, compact = false }: WorkConceptVisualProps) {
  return (
    <div
      data-visual-id={id}
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-ink text-pureWhite ${
        compact ? 'min-h-[260px] p-5' : 'min-h-[340px] p-6 sm:p-8'
      }`}
    >
      <div className="flex items-center justify-between border-b border-pureWhite/15 pb-3 font-mono text-xs uppercase tracking-technical text-pureWhite/70">
        <span>JUNXION</span>
        <span className="text-electricLime">Coming soon</span>
      </div>
      <p className="my-auto font-display text-xl font-bold tracking-editorial text-pureWhite">
        Case study in preparation
      </p>
    </div>
  );
}
