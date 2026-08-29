export const TASK_STATUS = {
  PENDING: "PENDING",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
};

export const TASK_STATUS_OPTIONS = [
  {
    value: "",
    label: "All Status",
  },
  {
    value: TASK_STATUS.PENDING,
    label: "Pending",
  },
  {
    value: TASK_STATUS.IN_PROGRESS,
    label: "In Progress",
  },
  {
    value: TASK_STATUS.COMPLETED,
    label: "Completed",
  },
];

export const getStatusLabel = (status) => {
  switch (status) {
    case TASK_STATUS.PENDING:
      return "Pending";

    case TASK_STATUS.IN_PROGRESS:
      return "In Progress";

    case TASK_STATUS.COMPLETED:
      return "Completed";

    default:
      return status;
  }
};