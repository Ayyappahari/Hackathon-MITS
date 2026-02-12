function TaskCard({ task, onComplete }) {
  const now = new Date();
  const deadline = new Date(task.deadline);
  const diff = deadline - now;

  let borderColor = "border-green-500";
  let timeText = "";

  if (diff < 0) {
    borderColor = "border-red-500";
    timeText = "Overdue";
  } else {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    timeText = `${days} day${days !== 1 ? "s" : ""} left`;

    if (days <= 2) borderColor = "border-orange-500";
  }

  return (
<div
  className={`border-l-4 ${borderColor} bg-white p-5 rounded-2xl shadow-md transform hover:-translate-y-1 hover:shadow-lg transition duration-200`}
>
      
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-gray-800">
          {task.title}
        </h3>

        <span
  className={`text-xs px-2 py-1 rounded-full ${
    task.priority === "High"
      ? "bg-red-100 text-red-600"
      : task.priority === "Medium"
      ? "bg-orange-100 text-orange-600"
      : "bg-green-100 text-green-600"
  }`}
>
  {task.priority}
</span>

      </div>

      <p className="text-sm text-gray-500 mt-2">
        Due: {deadline.toLocaleDateString()}
      </p>

      <p className={`text-sm mt-1 font-medium ${
        diff < 0 ? "text-red-500" : "text-gray-600"
      }`}>
        {timeText}
      </p>

      <div className="mt-4 flex justify-between items-center">
        <span className={`text-xs px-2 py-1 rounded-full ${
          task.status === "completed"
            ? "bg-green-100 text-green-600"
            : "bg-yellow-100 text-yellow-600"
        }`}>
          {task.status}
        </span>

        {task.status !== "completed" && (
          <button
            onClick={() => onComplete(task.id)}
            className="text-sm text-blue-600 hover:underline"
          >
            Mark Complete
          </button>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
