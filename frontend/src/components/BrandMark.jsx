const BrandMark = ({ compact = false }) => (
  <div className="flex items-center gap-3">
    <div className="brand-mark" aria-hidden="true">
      <span className="brand-mark-node brand-mark-node-a" />
      <span className="brand-mark-node brand-mark-node-b" />
      <span className="brand-mark-node brand-mark-node-c" />
      <span className="brand-mark-line brand-mark-line-a" />
      <span className="brand-mark-line brand-mark-line-b" />
      <span className="brand-mark-core">F</span>
    </div>
    {!compact && (
      <div>
        <p className="text-lg font-extrabold tracking-tight text-ink">FlowForge</p>
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
          Work Intelligence
        </p>
      </div>
    )}
  </div>
);

export default BrandMark;
