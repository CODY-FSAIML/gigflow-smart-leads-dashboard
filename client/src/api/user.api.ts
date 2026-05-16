import { API } from "./axios";
import { type AuthUser } from "../store/auth.store";

export const getUsers = async () => {
  const response = await API.get<{ users: AuthUser[] }>("/users");
  return response.data;
};

export const promoteUser = async (id: string) => {
  const response = await API.patch<{ user: AuthUser; message: string }>(
    `/users/${id}/promote`
  );

  return response.data;
};
