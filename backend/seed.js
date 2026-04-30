import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./src/config/db.js";
import Project from "./src/models/Project.js";
import Task from "./src/models/Task.js";
import User from "./src/models/User.js";

dotenv.config();

const run = async () => {
  await connectDB();
  await Promise.all([User.deleteMany({}), Project.deleteMany({}), Task.deleteMany({})]);

  const admin = await User.create({
    name: "Avery Stone",
    email: "admin@flowforge.dev",
    password: "password123",
    role: "Admin"
  });

  const member = await User.create({
    name: "Mira Patel",
    email: "member@flowforge.dev",
    password: "password123",
    role: "Member"
  });

  const project = await Project.create({
    title: "Launch Intelligence Workspace",
    description: "Build a smarter operating rhythm for product and growth work.",
    createdBy: admin._id,
    members: [admin._id, member._id]
  });

  const today = new Date();
  const addDays = (days) => new Date(today.getTime() + days * 24 * 60 * 60 * 1000);

  await Task.create([
    {
      title: "Audit sprint blockers",
      description: "Find repeated blockers and define next-week intervention points.",
      assignedTo: admin._id,
      projectId: project._id,
      status: "In Progress",
      dueDate: addDays(1)
    },
    {
      title: "Refresh hiring dashboard",
      description: "Tune metrics cards, score display, and overdue visibility.",
      assignedTo: member._id,
      projectId: project._id,
      status: "Todo",
      dueDate: addDays(4)
    },
    {
      title: "Close analytics handoff",
      description: "Document workstream ownership and mark finished items.",
      assignedTo: member._id,
      projectId: project._id,
      status: "Done",
      dueDate: addDays(-2),
      completedAt: addDays(-3)
    }
  ]);

  console.log("Seed complete");
  console.log("Admin: admin@flowforge.dev / password123");
  console.log("Member: member@flowforge.dev / password123");
  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
