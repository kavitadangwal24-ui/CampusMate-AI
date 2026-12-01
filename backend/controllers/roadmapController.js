import Roadmap from "../models/Roadmap.js";

// GET STUDENT ROADMAP
export const getRoadmap = async (req, res) => {
  try {
    let roadmap = await Roadmap.findOne({
      user: req.user._id
    });

    if (!roadmap) {
      roadmap = await Roadmap.create({
        user: req.user._id
      });
    }

    return res.status(200).json({
      success: true,
      roadmap
    });

  } catch (error) {
    console.error("Get Roadmap Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch roadmap"
    });
  }
};

// UPDATE STUDENT PROGRESS
export const updateRoadmap = async (req, res) => {
  try {
    const {
      completedTopics,
      currentLevel,
      targetRole
    } = req.body;

    const updateData = {};

    if (completedTopics !== undefined) {
      if (
        !Array.isArray(completedTopics) ||
        !completedTopics.every(
          (topic) =>
            typeof topic === "string" &&
            topic.trim().length > 0
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid completed topics"
        });
      }

      updateData.completedTopics = [
        ...new Set(
          completedTopics.map((topic) => topic.trim())
        )
      ];
    }

    if (currentLevel !== undefined) {
      const allowedLevels = [
        "Beginner",
        "Intermediate",
        "Advanced"
      ];

      if (!allowedLevels.includes(currentLevel)) {
        return res.status(400).json({
          success: false,
          message: "Invalid learning level"
        });
      }

      updateData.currentLevel = currentLevel;
    }

    if (targetRole !== undefined) {
      if (
        typeof targetRole !== "string" ||
        !targetRole.trim() ||
        targetRole.trim().length > 100
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid target role"
        });
      }

      updateData.targetRole = targetRole.trim();
    }

    const roadmap = await Roadmap.findOneAndUpdate(
      { user: req.user._id },
      {
        $set: updateData,
        $setOnInsert: {
          user: req.user._id
        }
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    return res.status(200).json({
      success: true,
      message: "Roadmap updated successfully",
      roadmap
    });

  } catch (error) {
    console.error("Update Roadmap Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update roadmap"
    });
  }
};