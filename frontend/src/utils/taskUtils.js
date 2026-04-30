export const STATUSES = ["Todo", "In Progress", "Done"];

export const isOverdue = (task) => {
  if (!task?.dueDate || task.status === "Done") return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(task.dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
};

export const prettyDate = (date) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric"
  }).format(new Date(date));

export const priorityClass = (priority) => {
  if (priority === "High") return "bg-red-100 text-red-700";
  if (priority === "Medium") return "bg-amber-100 text-amber-700";
  return "bg-emerald-100 text-emerald-700";
};

export const calculateScore = (tasks) => {
  if (!tasks.length) return 0;
  const onTimeCompleted = tasks.filter((task) => {
    if (task.status !== "Done") return false;
    const completedAt = task.completedAt ? new Date(task.completedAt) : new Date(task.updatedAt);
    return completedAt <= new Date(task.dueDate);
  }).length;

  return Math.round((onTimeCompleted / tasks.length) * 100);
};
