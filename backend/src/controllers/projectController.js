import Project from "../models/Project.js";
import Task from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createProject = asyncHandler(async (req, res) => {
  const { title, description, members = [] } = req.body;

  if (!title || !description) {
    res.status(400);
    throw new Error("Title and description are required");
  }

  const project = await Project.create({
    title,
    description,
    createdBy: req.user._id,
    members: Array.from(new Set([req.user._id.toString(), ...members]))
  });

  res.status(201).json(await project.populate("createdBy members", "name email role"));
});

export const getProjects = asyncHandler(async (req, res) => {
  const query =
    req.user.role === "Admin"
      ? {}
      : {
          $or: [{ createdBy: req.user._id }, { members: req.user._id }]
        };

  const projects = await Project.find(query)
    .populate("createdBy members", "name email role")
    .sort({ createdAt: -1 });

  res.json(projects);
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  project.title = req.body.title ?? project.title;
  project.description = req.body.description ?? project.description;
  project.members = req.body.members ?? project.members;

  const updated = await project.save();
  res.json(await updated.populate("createdBy members", "name email role"));
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  await Task.deleteMany({ projectId: project._id });
  await project.deleteOne();

  res.json({ message: "Project and related tasks deleted" });
});
