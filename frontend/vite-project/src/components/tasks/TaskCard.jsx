import {
  CalendarDays,
  Check,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

import {
  getStatusLabel,
  TASK_STATUS,
} from "../../constants/taskConstants";

const TaskCard = ({
  task,
  onEdit,
  onDelete,
  onComplete,
  onView,
}) => {
  const statusClasses = {
    [TASK_STATUS.PENDING]:
      "bg-yellow-100 text-yellow-700",

    [TASK_STATUS.IN_PROGRESS]:
      "bg-blue-100 text-blue-700",

    [TASK_STATUS.COMPLETED]:
      "bg-green-100 text-green-700",
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-slate-800">
            {task.title}
          </h3>

          {task.description && (
            <p className="mt-1 line-clamp-2 text-sm text-slate-500">
              {task.description}
            </p>
          )}
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
            statusClasses[task.status] ||
            "bg-slate-100 text-slate-600"
          }`}
        >
          {getStatusLabel(task.status)}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-1 text-xs text-slate-500">
        <CalendarDays size={15} />

        {task.dueDate
          ? new Date(task.dueDate).toLocaleDateString()
          : "No due date"}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t pt-3">
        <button
          onClick={() => onView(task.id)}
          className="flex items-center gap-1 rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200"
        >
          <Eye size={14} />
          View
        </button>

        <button
          onClick={() => onEdit(task.id)}
          className="flex items-center gap-1 rounded-md bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-100"
        >
          <Pencil size={14} />
          Edit
        </button>

        {task.status !== TASK_STATUS.COMPLETED && (
          <button
            onClick={() => onComplete(task)}
            className="flex items-center gap-1 rounded-md bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700 hover:bg-green-100"
          >
            <Check size={14} />
            Complete
          </button>
        )}

        <button
          onClick={() => onDelete(task.id)}
          className="flex items-center gap-1 rounded-md bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;