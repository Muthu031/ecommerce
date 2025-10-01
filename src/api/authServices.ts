import axiosInstance ,{ setToken } from "../config/axiosInstance";

type LoginResponse = {
  token: string; // your backend should return JWT
  user: { id: number; username: string };
};

export const login = async (email: string, password: string) => {
  const res = await axiosInstance.post<LoginResponse>("/login", {
    email,
    password,
  });

  // Save token to storage & set default headers
  if (res.data.token) {
    setToken(res.data.token);
  }

  return res.data;
};

export const logout = async () => {
  await axiosInstance.post("/api/logout");
  localStorage.removeItem("authToken");
};
