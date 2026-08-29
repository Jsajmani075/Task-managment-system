import api from "./api";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const getTasks = async (params = {}) => {
  const response = await api.get(
    API_ENDPOINTS.TASKS.LIST,
    { params }
  );

  return response.data;
};

export const getTaskById = async (id) => {
  const response = await api.get(
    API_ENDPOINTS.TASKS.DETAILS(id)
  );

  return response.data;
};

export const createTask = async (data) => {
  const response = await api.post(
    API_ENDPOINTS.TASKS.CREATE,
    data
  );

  return response.data;
};

export const updateTask = async (id, data) => {
  const response = await api.put(
    API_ENDPOINTS.TASKS.UPDATE(id),
    data
  );

  return response.data;
};

export const deleteTask = async (id) => {
  const response = await api.delete(
    API_ENDPOINTS.TASKS.DELETE(id)
  );

  return response.data;
};