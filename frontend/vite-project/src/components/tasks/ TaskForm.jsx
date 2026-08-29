import { useEffect, useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";

const TaskForm = ({
  initialData = null,
  onSubmit,
  submitting = false,
  submitText = "Create Task",
}) => {
  const isEditMode = Boolean(initialData?.id);

  const getInitialFormData = () => ({
    title: initialData?.title || "",
    description: initialData?.description || "",
    dueDate: initialData?.dueDate
      ? initialData.dueDate.slice(0, 10)
      : "",
    status: initialData?.status || "PENDING",
  });

  const [formData, setFormData] = useState(
    getInitialFormData()
  );

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(getInitialFormData());
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!isEditMode && !formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (
      formData.title.trim() &&
      formData.title.trim().length < 3
    ) {
      newErrors.title =
        "Title must be at least 3 characters";
    }

    if (formData.description.length > 500) {
      newErrors.description =
        "Description cannot exceed 500 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const originalData = getInitialFormData();

  const hasChanges = isEditMode
    ? Object.keys(formData).some(
        (key) =>
          formData[key] !== originalData[key]
      )
    : true;

    const handleSubmit = async (event) => {
      event.preventDefault();
    
      if (!validate()) {
        return;
      }
    
      if (isEditMode && !hasChanges) {
        return;
      }
    
      const payload = {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
    
        dueDate: formData.dueDate
          ? new Date(formData.dueDate).toISOString()
          : null,
      };
    
      await onSubmit(payload);
    };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <Input
        label="Title"
        name="title"
        type="text"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter task title"
        error={errors.title}
        required={!isEditMode}
      />

      <div className="space-y-1">
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-700"
        >
          Description
        </label>

        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          placeholder="Enter task description"
          className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
            errors.description
              ? "border-red-500"
              : "border-slate-300"
          }`}
        />

        {errors.description && (
          <p className="text-xs text-red-600">
            {errors.description}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label
            htmlFor="status"
            className="block text-sm font-medium text-slate-700"
          >
            Status
          </label>

          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">
              In Progress
            </option>
            <option value="COMPLETED">
              Completed
            </option>
          </select>
        </div>

        <Input
          label="Due Date"
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          error={errors.dueDate}
        />
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          loading={submitting}
          disabled={isEditMode && !hasChanges}
        >
          {submitText}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;