import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/layout/Navbar";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import { getErrorMessage } from "../utils/errorHandler";
import TaskForm from "../components/tasks/ TaskForm";
import { getTaskById, updateTask } from "../services/ task.service";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] =
    useState(false);
  const [error, setError] = useState("");

  const loadTask = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getTaskById(id);

      setTask(response.data?.task || response.data || null);
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTask();
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);

      await updateTask(id, data);

      toast.success(
        "Task updated successfully"
      );

      navigate(`/tasks/${id}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <button
          onClick={() =>
            navigate(`/tasks/${id}`)
          }
          className="mb-4 flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to task
        </button>

        <div className="rounded-lg border bg-white p-5 shadow-sm sm:p-6">
          <h1 className="mb-6 text-xl font-bold text-slate-800">
            Edit Task
          </h1>

          {loading ? (
            <Loader text="Loading task..." />
          ) : error ? (
            <ErrorMessage
              message={error}
              onRetry={loadTask}
            />
          ) : task ? (
            <TaskForm
              initialData={task}
              onSubmit={handleSubmit}
              submitting={submitting}
              submitText="Update Task"
            />
          ) : (
            <p className="text-sm text-slate-500">
              Task not found.
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default EditTask;