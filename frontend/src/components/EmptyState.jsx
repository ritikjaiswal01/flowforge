import { Sparkles } from "lucide-react";

const EmptyState = ({ title, message }) => (
  <div className="grid min-h-[260px] place-items-center rounded-lg border border-dashed border-slate-300 bg-white/70 p-8 text-center">
    <div>
      <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-lg bg-teal-50 text-forge">
        <Sparkles size={20} />
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">{message}</p>
    </div>
  </div>
);

export default EmptyState;
