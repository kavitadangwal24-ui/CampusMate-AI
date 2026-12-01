
import API from "../../services/api.js";

const getDashboardStats = async () => {
  const response = await API.get("/dashboard");
  return response.data;
};

const dashboardService = {
  getDashboardStats
};

export default dashboardService;
