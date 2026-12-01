
import API from "../../services/api.js";

const getRoadmap = async () => {
  const response = await API.get("/roadmap");
  return response.data;
};

const updateRoadmap = async (roadmapData) => {
  const response = await API.put("/roadmap", roadmapData);
  return response.data;
};

const roadmapService = {
  getRoadmap,
  updateRoadmap
};

export default roadmapService;
