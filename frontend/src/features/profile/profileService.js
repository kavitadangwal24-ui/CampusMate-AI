
import API from "../../services/api.js";

const getProfile = async () => {
  const response = await API.get("/profile");
  return response.data;
};

const updateProfile = async (profileData) => {
  const response = await API.put("/profile", profileData);
  return response.data;
};

const profileService = {
  getProfile,
  updateProfile
};

export default profileService;
