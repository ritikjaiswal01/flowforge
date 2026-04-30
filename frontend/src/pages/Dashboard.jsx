import { AlertTriangle, CheckCircle2, ClipboardList, TimerReset } from "lucide-react";
import EmptyState from "../components/EmptyState";
import MetricCard from "../components/MetricCard";
import ProductivityScore from "../components/ProductivityScore";
import ProgressChart from "../components/ProgressChart";
import TaskCard from "../components/TaskCard";
import { useData } from "../context/DataContext";
import { calculateScore, isOverdue, STATUSES } from "../utils/taskUtils";

const Dashboard = () => {
  const { tasks } = useData();
  const total = tasks.length;
  const done = tasks.filter((task) => task.status === "Done").length;
  const overdue = tasks.filter(isOverdue);
  const inProgress = tasks.filter((task) => task.status === "In Progress").length;
  const todo = tasks.filter((task) => task.status === "Todo").length;
  const score = calculateScore(tasks);

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-lg bg-white p-6 shadow-soft md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forge">Command Center</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Smart Work Intelligence Dashboard</h1>
          <p className="mt-3 max-w-2xl text-slate-500">
            A live operating view of progress, urgency, and delivery quality across team work.
          </p>
        </div>
        <div className="rounded-lg bg-teal-50 px-4 py-3 text-sm font-semibold text-forge">
          {STATUSES.length} workflow stages monitored
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={ClipboardList} label="Total tasks" value={total} detail="Tracked work items" />
        <MetricCard icon={CheckCircle2} label="Completed" value={done} detail="Finished tasks" tone="slate" />
        <MetricCard icon={AlertTriangle} label="Overdue" value={overdue.length} detail="Needs attention" tone="coral" />
        <MetricCard icon={TimerReset} label="Active" value={todo + inProgress} detail="Todo or in progress" tone="amber" />
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <ProductivityScore score={score} />
        <ProgressChart todo={todo} inProgress={inProgress} done={done} />
      </section>

      <section className="rounded-lg border border-black/5 bg-white p-6 shadow-soft">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-400">Overdue Heatmap</p>
            <h2 className="mt-1 text-xl font-bold">Risk radar</h2>
          </div>
        </div>
        {overdue.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {overdue.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>
        ) : (
          <EmptyState title="No overdue work" message="The dashboard will highlight past-due tasks here as soon as they appear." />
        )}
      </section>
    </div>
  );
};

export default Dashboard;
