import { CalendarDays, Trash2 } from "lucide-react";
import { isOverdue, priorityClass, prettyDate } from "../utils/taskUtils";

const TaskCard = ({ task, onDelete, draggable, onDragStart }) => {
  const overdue = isOverdue(task);

  return (
    <article
      draggable={draggable}
      onDragStart={onDragStart}
      className={`group rounded-lg border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft ${
        overdue ? "border-red-200 ring-2 ring-red-100" : "border-black/5"
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold leading-snug">{task.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm leading-5 text-slate-500">{task.description}</p>
        </div>
        {onDelete && (
          <button
            className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-slate-400 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
            onClick={() => onDelete(task._id)}
            title="Delete task"
            aria-label="Delete task"
          >
            <Trash2 size={15} />
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`badge ${priorityClass(task.priority)}`}>{task.priority}</span>
        {overdue && <span className="badge bg-red-100 text-red-700">Overdue</span>}
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span className="font-semibold">{task.assignedTo?.name || "Unassigned"}</span>
        <span className="flex items-center gap-1">
          <CalendarDays size={13} />
          {prettyDate(task.dueDate)}
        </span>
      </div>
    </article>
  );
};

export default TaskCard;
