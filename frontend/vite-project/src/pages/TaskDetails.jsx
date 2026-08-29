import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Pencil,
} from "lucide-react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/layout/Navbar";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import {
  getStatusLabel,
  TASK_STATUS,
} from "../constants/taskConstants";

import { getErrorMessage } from "../utils/errorHandler";
import { getTaskById, updateTask } from "../services/ task.service";

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const loadTask = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getTaskById(id);
      setTask(response.data?.task || []);
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTask();
  }, [id]);

  const handleComplete = async () => {
    try {
      setUpdating(true);

      const response = await updateTask(id, {
        status: TASK_STATUS.COMPLETED,
      });

      setTask(
        response.data ||
        response.task ||
        {
          ...task,
          status: TASK_STATUS.COMPLETED,
        }
      );

      toast.success(
        "Task marked as completed"
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="mb-4 flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to tasks
        </button>

        <div className="rounded-lg border bg-white p-5 shadow-sm sm:p-6">
          {loading ? (
            <Loader text="Loading task..." />
          ) : error ? (
            <ErrorMessage
              message={error}
              onRetry={loadTask}
            />
          ) : !task ? (
            <p className="text-sm text-slate-500">
              Task not found.
            </p>
          ) : (
            <>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-slate-800">
                    {task.title}
                  </h1>

                  <span className="mt-2 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {getStatusLabel(task.status)}
                  </span>
                </div>

                <Button
                  variant="secondary"
                  onClick={() =>
                    navigate(`/tasks/${id}/edit`)
                  }
                >
                  <span className="flex items-center gap-1">
                    <Pencil size={15} />
                    Edit
                  </span>
                </Button>
              </div>

              <div className="mt-6 border-t pt-5">
                <h2 className="text-sm font-semibold text-slate-700">
                  Description
                </h2>

                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                  {task.description ||
                    "No description provided."}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                <CalendarDays size={17} />

                Due Date:{" "}
                {task.dueDate
                  ? new Date(
                      task.dueDate
                    ).toLocaleDateString()
                  : "No due date"}
              </div>

              {task.status !==
                TASK_STATUS.COMPLETED && (
                <div className="mt-6 border-t pt-5">
                  <Button
                    onClick={handleComplete}
                    loading={updating}
                  >
                    Mark as Completed
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default TaskDetails;