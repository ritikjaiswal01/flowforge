const ProgressChart = ({ todo, inProgress, done }) => {
  const total = Math.max(todo + inProgress + done, 1);
  const bars = [
    { label: "Todo", value: todo, color: "bg-slate-300" },
    { label: "In Progress", value: inProgress, color: "bg-amberline" },
    { label: "Done", value: done, color: "bg-forge" }
  ];

  return (
    <section className="rounded-lg border border-black/5 bg-white p-6 shadow-soft">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Progress Chart</p>
          <h2 className="mt-1 text-xl font-bold">Work distribution</h2>
        </div>
      </div>
      <div className="space-y-5">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-semibold">{bar.label}</span>
              <span className="text-slate-500">{bar.value} tasks</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${bar.color} transition-all duration-700`}
                style={{ width: `${(bar.value / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProgressChart;
