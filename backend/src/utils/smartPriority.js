export const deriveSmartPriority = (dueDate) => {
  if (!dueDate) return "Low";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);

  const daysUntilDue = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

  if (daysUntilDue < 2) return "High";
  if (daysUntilDue <= 5) return "Medium";
  return "Low";
};
