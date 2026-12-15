import apiRequest from "./api";

export const authService = {
  login: (credentials) =>
    apiRequest("/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
  register: (payload) =>
    apiRequest("/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export default authService;
