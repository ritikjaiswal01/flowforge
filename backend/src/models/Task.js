import mongoose from "mongoose";
import { deriveSmartPriority } from "../utils/smartPriority.js";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Task description is required"],
      trim: true
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true
    },
    status: {
      type: String,
      enum: ["Todo", "In Progress", "Done"],
      default: "Todo"
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low"
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"]
    },
    completedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

taskSchema.pre("validate", function assignSmartPriority(next) {
  if (this.isModified("dueDate") || this.isNew) {
    this.priority = deriveSmartPriority(this.dueDate);
  }

  if (this.isModified("status")) {
    this.completedAt = this.status === "Done" ? new Date() : null;
  }

  next();
});

export default mongoose.model("Task", taskSchema);
