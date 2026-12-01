
import API from "../../services/api.js";

// Save Coding Submission
const saveSubmission = async (submissionData) => {
  const response = await API.post("/coding", submissionData);
  return response.data;
};

// Get Coding History
const getCodingHistory = async () => {
  const response = await API.get("/coding/history");
  return response.data;
};

const codingService = {
  saveSubmission,
  getCodingHistory
};

export default codingService;
