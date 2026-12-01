import API from "../../services/api.js";

// REGISTER
const register = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

// LOGIN
const login = async (userData) => {
  const response = await API.post("/auth/login", userData);
  return response.data;
};

// GET LOGGED-IN USER
const getMe = async () => {
  const response = await API.get("/auth/me");
  return response.data;
};

const authService = {
  register,
  login,
  getMe
};

export default authService;
