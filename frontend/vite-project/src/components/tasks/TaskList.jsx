import TaskCard from "./TaskCard";

const TaskList = ({
  tasks,
  onEdit,
  onDelete,
  onComplete,
  onView,
}) => {
  if (!tasks.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-sm text-slate-500">
          No tasks found.
        </p>

        <p className="mt-1 text-xs text-slate-400">
          Try changing your search or filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onComplete={onComplete}
          onView={onView}
        />
      ))}
    </div>
  );
};

export default TaskList;