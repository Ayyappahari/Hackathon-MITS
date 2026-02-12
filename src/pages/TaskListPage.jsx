import { useState } from "react";
import TaskCard from "../components/tasks/TaskCard";
import { Link } from "react-router-dom";

function TaskListPage() {
    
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

  const handleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status: "completed" } : task
    ));
  };

  return (
  <div className="p-6 pt-8">

    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold">Task List</h1>

      <Link
        to="/add-task"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add Task
      </Link>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onComplete={handleComplete}
        />
      ))}
    </div>

  </div>
);

}

export default TaskListPage;
