import TaskCard from "./TaskCard";

function TaskSection({ title, tasks, onComplete, tint = "", emptyMessage = "No tasks here 🎉" }) {
  return (
    <div className={`bg-white rounded-xl shadow p-5 ${tint}`}>

      <h2 className="text-lg font-semibold mb-4">
        {title}
      </h2>

      {tasks.length === 0 ? (
        <p className="text-gray-400 text-sm mt-4">
          {emptyMessage}
        </p>
      ) : (
        <div className="space-y-4">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={onComplete}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default TaskSection;
