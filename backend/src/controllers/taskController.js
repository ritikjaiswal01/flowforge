import Task from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const buildTaskQuery = (req) => {
  const { status, priority, assignedTo, projectId } = req.query;
  const query = {};

  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (assignedTo) query.assignedTo = assignedTo;
  if (projectId) query.projectId = projectId;

  return query;
};

export const createTask = asyncHandler(async (req, res) => {
  const { title, description, assignedTo, projectId, dueDate, status } = req.body;

  if (!title || !description || !assignedTo || !projectId || !dueDate) {
    res.status(400);
    throw new Error("Title, description, assignee, project, and due date are required");
  }

  const task = await Task.create({
    title,
    description,
    assignedTo,
    projectId,
    dueDate,
    status: status || "Todo"
  });

  res.status(201).json(
    await task.populate([
      { path: "assignedTo", select: "name email role" },
      { path: "projectId", select: "title description" }
    ])
  );
});

export const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find(buildTaskQuery(req))
    .populate("assignedTo", "name email role")
    .populate("projectId", "title description")
    .sort({ dueDate: 1, createdAt: -1 });

  res.json(tasks);
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  const allowedFields = ["title", "description", "assignedTo", "projectId", "status", "dueDate"];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) task[field] = req.body[field];
  });

  const updated = await task.save();
  res.json(
    await updated.populate([
      { path: "assignedTo", select: "name email role" },
      { path: "projectId", select: "title description" }
    ])
  );
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  await task.deleteOne();
  res.json({ message: "Task deleted" });
});
