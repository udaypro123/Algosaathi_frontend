import api from "../../../API/api";
import { GET_ALL_USERS } from "../../AdminPannel/api/routes";


export const getAllUsers = async (params?: { page?: number; limit?: number; search?: string }) => {
  const res = await api.get(GET_ALL_USERS, { params });
  return res.data;
};

export const setUserActiveStatus = async (userId: string, isActive: boolean) => {
  const res = await api.patch(`/users/${encodeURIComponent(userId)}/status`, { isActive });
  return res.data;
};