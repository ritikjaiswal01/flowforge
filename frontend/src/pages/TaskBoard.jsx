import { Filter, Plus, X } from "lucide-react";
import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState";
import TaskCard from "../components/TaskCard";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { isOverdue, STATUSES } from "../utils/taskUtils";

const defaultTask = {
  title: "",
  description: "",
  projectId: "",
  assignedTo: "",
  dueDate: ""
};

const TaskBoard = () => {
  const { user } = useAuth();
  const { projects, tasks, createProject, createTask, deleteTask, updateTask } = useData();
  const [filters, setFilters] = useState({ status: "", priority: "", assignedTo: "" });
  const [taskForm, setTaskForm] = useState(defaultTask);
  const [projectForm, setProjectForm] = useState({ title: "", description: "" });
  const [error, setError] = useState("");

  const assignees = useMemo(() => {
    const map = new Map();
    tasks.forEach((task) => {
      if (task.assignedTo?._id) map.set(task.assignedTo._id, task.assignedTo);
    });
    projects.flatMap((project) => project.members || []).forEach((member) => map.set(member._id, member));
    if (user?.id) map.set(user.id, user);
    return Array.from(map.values());
  }, [projects, tasks, user]);

  const filteredTasks = useMemo(
    () =>
      tasks.filter((task) => {
        const matchesStatus = !filters.status || task.status === filters.status;
        const matchesPriority = !filters.priority || task.priority === filters.priority;
        const assigneeId = task.assignedTo?._id || task.assignedTo?.id;
        const matchesAssignee = !filters.assignedTo || assigneeId === filters.assignedTo;
        return matchesStatus && matchesPriority && matchesAssignee;
      }),
    [filters, tasks]
  );

  const grouped = useMemo(
    () =>
      STATUSES.reduce((acc, status) => {
        acc[status] = filteredTasks.filter((task) => task.status === status);
        return acc;
      }, {}),
    [filteredTasks]
  );

  const activeCount = tasks.filter((task) => task.status !== "Done").length;
  const overdueCount = tasks.filter(isOverdue).length;

  const handleFilter = (event) => {
    const next = { ...filters, [event.target.name]: event.target.value };
    setFilters(next);
  };

  const handleCreateProject = async (event) => {
    event.preventDefault();
    if (!projectForm.title.trim() || !projectForm.description.trim()) {
      setError("Project title and description are required");
      return;
    }
    setError("");
    const project = await createProject(projectForm);
    setTaskForm((current) => ({ ...current, projectId: project._id, assignedTo: user.id }));
    setProjectForm({ title: "", description: "" });
  };

  const handleCreateTask = async (event) => {
    event.preventDefault();
    if (!taskForm.title.trim() || !taskForm.description.trim() || !taskForm.projectId || !taskForm.assignedTo || !taskForm.dueDate) {
      setError("All task fields are required");
      return;
    }
    setError("");
    await createTask(taskForm);
    setTaskForm({ ...defaultTask, projectId: taskForm.projectId, assignedTo: taskForm.assignedTo });
  };

  const onDrop = async (event, status) => {
    const taskId = event.dataTransfer.getData("taskId");
    const task = tasks.find((item) => item._id === taskId);
    if (taskId && task?.status !== status) await updateTask(taskId, { status });
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="surface p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-teal-50 text-forge">
              <Plus size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Create</p>
              <h1 className="text-xl font-bold">Projects and smart tasks</h1>
            </div>
          </div>
          {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
          {user?.role === "Admin" && (
            <form className="mb-5 grid gap-3 border-b border-slate-100 pb-5" onSubmit={handleCreateProject}>
              <input
                className="input"
                placeholder="Project title"
                value={projectForm.title}
                onChange={(event) => setProjectForm({ ...projectForm, title: event.target.value })}
              />
              <textarea
                className="input min-h-20 resize-none"
                placeholder="Project description"
                value={projectForm.description}
                onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })}
              />
              <button className="button-primary">Create project</button>
            </form>
          )}

          <form className="grid gap-3" onSubmit={handleCreateTask}>
            <input
              className="input"
              placeholder="Task title"
              value={taskForm.title}
              onChange={(event) => setTaskForm({ ...taskForm, title: event.target.value })}
            />
            <textarea
              className="input min-h-20 resize-none"
              placeholder="Task description"
              value={taskForm.description}
              onChange={(event) => setTaskForm({ ...taskForm, description: event.target.value })}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <select className="input" value={taskForm.projectId} onChange={(event) => setTaskForm({ ...taskForm, projectId: event.target.value })}>
                <option value="">Select project</option>
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.title}
                  </option>
                ))}
              </select>
              <select className="input" value={taskForm.assignedTo} onChange={(event) => setTaskForm({ ...taskForm, assignedTo: event.target.value })}>
                <option value="">Assign user</option>
                {assignees.map((assignee) => (
                  <option key={assignee._id || assignee.id} value={assignee._id || assignee.id}>
                    {assignee.name}
                  </option>
                ))}
              </select>
            </div>
            <input
              className="input"
              type="date"
              value={taskForm.dueDate}
              onChange={(event) => setTaskForm({ ...taskForm, dueDate: event.target.value })}
            />
            <button className="button-primary">Create smart task</button>
          </form>
        </div>

        <div className="surface p-6">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-700">
                <Filter size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Filters</p>
                <h2 className="text-xl font-bold">Focus the board</h2>
              </div>
            </div>
            <button className="icon-button" title="Clear filters" aria-label="Clear filters" onClick={() => setFilters({ status: "", priority: "", assignedTo: "" })}>
              <X size={17} />
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <select className="input" name="status" value={filters.status} onChange={handleFilter}>
              <option value="">All statuses</option>
              {STATUSES.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
            <select className="input" name="priority" value={filters.priority} onChange={handleFilter}>
              <option value="">All priorities</option>
              {["Low", "Medium", "High"].map((priority) => (
                <option key={priority}>{priority}</option>
              ))}
            </select>
            <select className="input" name="assignedTo" value={filters.assignedTo} onChange={handleFilter}>
              <option value="">All assignees</option>
              {assignees.map((assignee) => (
                <option key={assignee._id || assignee.id} value={assignee._id || assignee.id}>
                  {assignee.name}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <BoardSignal label="Showing" value={`${filteredTasks.length}/${tasks.length}`} />
            <BoardSignal label="Active" value={activeCount} />
            <BoardSignal label="Overdue" value={overdueCount} tone="risk" />
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {STATUSES.map((status) => (
          <div
            key={status}
            className="lane-surface"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => onDrop(event, status)}
          >
            <div className="lane-header">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${status === "Todo" ? "bg-slate-400" : status === "In Progress" ? "bg-amberline" : "bg-forge"}`} />
                <h2 className="font-bold">{status}</h2>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">{grouped[status].length}</span>
            </div>
            <div className="space-y-3">
              {grouped[status].length ? (
                grouped[status].map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onDelete={deleteTask}
                    draggable
                    onDragStart={(event) => event.dataTransfer.setData("taskId", task._id)}
                  />
                ))
              ) : (
                <EmptyState title="No tasks here" message="Drag work into this lane or create a new task to start filling it." />
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

const BoardSignal = ({ label, value, tone = "default" }) => (
  <div className={`rounded-lg px-4 py-3 ${tone === "risk" ? "bg-red-50 text-red-700" : "bg-slate-100 text-slate-700"}`}>
    <p className="text-xs font-bold uppercase tracking-[0.16em] opacity-70">{label}</p>
    <p className="mt-1 text-lg font-bold">{value}</p>
  </div>
);

export default TaskBoard;
