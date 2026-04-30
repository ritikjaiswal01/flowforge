const ProductivityScore = ({ score }) => {
  const width = `${Math.min(100, Math.max(0, score))}%`;

  return (
    <section className="rounded-lg border border-black/5 bg-ink p-6 text-white shadow-soft">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-100">Productivity Score</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight">{score}/100</h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-slate-300">
          Based on completed work delivered on or before due dates.
        </p>
      </div>
      <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-teal-300 transition-all duration-700" style={{ width }} />
      </div>
    </section>
  );
};

export default ProductivityScore;
