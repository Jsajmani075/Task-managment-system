import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/layout/Navbar";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskList from "../components/tasks/TaskList";
import Pagination from "../components/common/Pagination";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

import {
  TASK_STATUS,
} from "../constants/taskConstants";

import { getErrorMessage } from "../utils/errorHandler";
import { deleteTask, getTasks, updateTask } from "../services/ task.service";

const Dashboard = () => {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = { pageNo: page };

      if (search.trim()) {
        params.title = search.trim();
      }

      if (status) {
        params.status = status;
      }

      const response = await getTasks(params);
      setTasks(response.data?.tasks || []);
      setTotalPages(response.data?.totalPages ?? 1);
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [search, status, page]);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1);
  }, [search, status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTasks();
    }, 400);

    return () => clearTimeout(timer);
  }, [loadTasks]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteTask(id);

      toast.success(
        "Task deleted successfully"
      );

      loadTasks();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleComplete = async (task) => {
    try {
      await updateTask(task.id, {
        status: TASK_STATUS.COMPLETED,
      });

      toast.success(
        "Task marked as completed"
      );

      loadTasks();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              My Tasks
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create and manage your tasks
            </p>
          </div>

          <button
            onClick={() =>
              navigate("/tasks/create")
            }
            className="flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Create Task
          </button>
        </div>

        <div className="mb-5">
          <TaskFilters
            search={search}
            status={status}
            onSearchChange={setSearch}
            onStatusChange={setStatus}
          />
        </div>

        {loading ? (
          <Loader text="Loading tasks..." />
        ) : error ? (
          <ErrorMessage
            message={error}
            onRetry={loadTasks}
          />
        ) : (
          <>
            <TaskList
              tasks={tasks}
              onEdit={(id) =>
                navigate(`/tasks/${id}/edit`)
              }
              onView={(id) =>
                navigate(`/tasks/${id}`)
              }
              onDelete={handleDelete}
              onComplete={handleComplete}
            />

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;