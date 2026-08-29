import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/layout/Navbar";



import { getErrorMessage } from "../utils/errorHandler";
import TaskForm from "../components/tasks/ TaskForm";
import { createTask } from "../services/ task.service";

const CreateTask = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data) => {
    try {
      setLoading(true);
  
      const selectedDate = new Date(data.dueDate);
  
      const now = new Date();
  
      selectedDate.setHours(
        now.getHours(),
        now.getMinutes(),
        now.getSeconds(),
        now.getMilliseconds()
      );
  
      const payload = {
        ...data,
        dueDate: selectedDate.toISOString(),
      };
    
      await createTask(payload);
  
      toast.success("Task created successfully");
  
      navigate("/dashboard");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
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
          <h1 className="mb-6 text-xl font-bold text-slate-800">
            Create Task
          </h1>

          <TaskForm
            onSubmit={handleSubmit}
            submitting={loading}
            submitText="Create Task"
          />
        </div>
      </main>
    </div>
  );
};

export default CreateTask;