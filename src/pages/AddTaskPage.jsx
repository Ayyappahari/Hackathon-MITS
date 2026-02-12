import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTaskPage() {
  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "Medium"
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.title || !task.deadline) {
      alert("Title and deadline required");
      return;
    }

    console.log("Task Submitted:", task);

    // Later → send to Supabase here

    navigate("/tasks");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6 pt-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-lg"
      >
        <h2 className="text-2xl font-semibold mb-6">Add New Task</h2>

        {/* Title */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={task.title}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter task title"
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={task.description}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Optional description"
          />
        </div>

        {/* Deadline */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Deadline
          </label>
          <input
            type="datetime-local"
            name="deadline"
            value={task.deadline}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Priority */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">
            Priority
          </label>
          <select
            name="priority"
            value={task.priority}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}

export default AddTaskPage;
