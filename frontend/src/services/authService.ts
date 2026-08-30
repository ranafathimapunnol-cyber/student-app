import api from "./api";

import type {
  LoginRequest,
  LoginResponse,
} from "../types/auth";


export const login = async (
  credentials: LoginRequest
): Promise<LoginResponse> => {

  const response = await api.post<LoginResponse>(
    "/token/",
    credentials
  );

  localStorage.setItem(
    "access_token",
    response.data.access
  );

  localStorage.setItem(
    "refresh_token",
    response.data.refresh
  );

  return response.data;
};


export const logout = (): void => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
};
