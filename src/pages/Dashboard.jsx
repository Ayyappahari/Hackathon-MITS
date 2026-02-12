import { useState } from "react";
import TaskSection from "../components/tasks/TaskSection";
import { Link } from "react-router-dom";

function Dashboard() {

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Math Assignment",
      deadline: "2026-02-14T18:00:00",
      priority: "High",
      status: "pending"
    },
    {
      id: 2,
      title: "Project Report",
      deadline: "2026-02-20T18:00:00",
      priority: "Medium",
      status: "pending"
    },
    {
      id: 3,
      title: "Lab Submission",
      deadline: "2026-02-10T18:00:00",
      priority: "Low",
      status: "completed"
    }
  ]);

  const now = new Date();

  /* ======================
     TASK FILTERING + SORT
  ======================= */

  const overdueTasks = tasks
    .filter(task =>
      new Date(task.deadline) < now && task.status !== "completed"
    )
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  const urgentTasks = tasks
    .filter(task => {
      const diff = new Date(task.deadline) - now;
      return diff > 0 && diff <= 2 * 24 * 60 * 60 * 1000;
    })
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  const upcomingTasks = tasks
    .filter(task => {
      const diff = new Date(task.deadline) - now;
      return diff > 2 * 24 * 60 * 60 * 1000;
    })
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  const completedTasks = tasks.filter(t => t.status === "completed");

  const completionPercent =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks.length / tasks.length) * 100);

  /* ======================
     COMPLETE HANDLER
  ======================= */

  const handleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, status: "completed" }
        : task
    ));
  };

  return (
    <div className="p-6 pt-8 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <Link
          to="/add-task"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Task
        </Link>
      </div>


      {/* ======================
         SUMMARY CARDS
      ======================= */}

      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <StatCard
          title="Total Tasks"
          value={tasks.length}
        />

        <StatCard
          title="Overdue"
          value={overdueTasks.length}
          color="text-red-500"
        />

        <StatCard
          title="Urgent"
          value={urgentTasks.length}
          color="text-orange-500"
        />

        <StatCard
          title="Completed"
          value={`${completionPercent}%`}
          color="text-green-600"
        />

      </div>


      {/* ======================
         PROGRESS BAR
      ======================= */}

      <div className="bg-white p-5 rounded-xl shadow mb-10">
        <p className="text-sm text-gray-500 mb-2">
          Overall Progress
        </p>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-green-500 h-3 rounded-full transition-all"
            style={{ width: `${completionPercent}%` }}
          />
        </div>

        <p className="text-sm text-gray-500 mt-2">
          {completionPercent}% Completed
        </p>
      </div>


      {/* ======================
         TASK SECTIONS
      ======================= */}

      <div className="grid md:grid-cols-3 gap-6">

        <TaskSection
          title={`Overdue (${overdueTasks.length})`}
          tasks={overdueTasks}
          emptyMessage="🔥 Urgent! Finish pending work!"
          tint="bg-red-50"
          onComplete={handleComplete}
        />

        <TaskSection
          title={`High Urgency (${urgentTasks.length})`}
          tasks={urgentTasks}
          emptyMessage="✨ Nothing urgent. Great job!"
          tint="bg-orange-50"
          onComplete={handleComplete}
        />

        <TaskSection
          title={`Upcoming (${upcomingTasks.length})`}
          tasks={upcomingTasks}
          emptyMessage="📚 Add tasks to plan ahead!"
          tint="bg-green-50"
          onComplete={handleComplete}
        />

      </div>

    </div>
  );
}


/* ======================
   STAT CARD COMPONENT
======================= */

function StatCard({ title, value, color = "text-blue-600" }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-2xl font-bold ${color}`}>
        {value}
      </p>
    </div>
  );
}

export default Dashboard;
