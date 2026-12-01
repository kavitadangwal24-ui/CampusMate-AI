
import API from "../../services/api.js";

const saveInterview = async (interviewData) => {
  const response = await API.post("/interviews", interviewData);
  return response.data;
};

const getInterviewHistory = async () => {
  const response = await API.get("/interviews/history");
  return response.data;
};

const generateFeedback = async (interviewData) => {
  const response = await API.post(
    "/interviews/feedback",
    interviewData
  );
  return response.data;
};

const interviewService = {
  saveInterview,
  getInterviewHistory,
  generateFeedback
};

export default interviewService;
