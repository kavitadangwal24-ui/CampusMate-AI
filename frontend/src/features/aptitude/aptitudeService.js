
import API from "../../services/api.js";

// Save quiz result
const saveAptitudeResult = async (resultData) => {
  const response = await API.post("/aptitude", resultData);
  return response.data;
};

// Get quiz history
const getAptitudeHistory = async () => {
  const response = await API.get("/aptitude/history");
  return response.data;
};

const aptitudeService = {
  saveAptitudeResult,
  getAptitudeHistory
};

export default aptitudeService;
