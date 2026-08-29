import api from "./api";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const registerUser = async (data) => {
  const response = await api.post(
    API_ENDPOINTS.AUTH.REGISTER,
    data
  );

  return response.data;
};

export const loginUser = async (data) => {
  const response = await api.post(
    API_ENDPOINTS.AUTH.LOGIN,
    data
  );

  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post(
    API_ENDPOINTS.AUTH.LOGOUT
  );

  return response.data;
};