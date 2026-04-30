const MetricCard = ({ label, value, detail, tone = "teal", icon: Icon }) => {
  const tones = {
    teal: "bg-teal-50 text-forge",
    coral: "bg-rose-50 text-coral",
    amber: "bg-amber-50 text-amber-700",
    slate: "bg-slate-100 text-slate-700"
  };

  return (
    <article className="rounded-lg border border-black/5 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="mb-5 flex items-center justify-between">
        <div className={`grid h-11 w-11 place-items-center rounded-lg ${tones[tone]}`}>
          <Icon size={20} />
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</span>
      </div>
      <p className="text-3xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{detail}</p>
    </article>
  );
};

export default MetricCard;
