const formatProfile = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  level: user.level,
  profileImage: user.profileImage,
  createdAt: user.createdAt
});

// GET PROFILE
export const getProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      profile: formatProfile(req.user)
    });

  } catch (error) {
    console.error("Get Profile Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch profile"
    });
  }
};

// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const { name, level } = req.body;

    if (name !== undefined) {
      if (
        typeof name !== "string" ||
        !name.trim() ||
        name.trim().length > 50
      ) {
        return res.status(400).json({
          success: false,
          message: "Name must be between 1 and 50 characters"
        });
      }

      req.user.name = name.trim();
    }

    if (level !== undefined) {
      const allowedLevels = [
        "Beginner",
        "Intermediate",
        "Advanced"
      ];

      if (!allowedLevels.includes(level)) {
        return res.status(400).json({
          success: false,
          message: "Invalid learning level"
        });
      }

      req.user.level = level;
    }

    const updatedUser = await req.user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile: formatProfile(updatedUser)
    });

  } catch (error) {
    console.error("Update Profile Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update profile"
    });
  }
};