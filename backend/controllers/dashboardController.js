
import Note from "../models/Note.js";
import Interview from "../models/Interview.js";
import Roadmap from "../models/Roadmap.js";
import Aptitude from "../models/Aptitude.js";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [
      notesCount,
      interviewsCount,
      aptitudeCount,
      roadmap
    ] = await Promise.all([
      Note.countDocuments({ user: userId }),
      Interview.countDocuments({ user: userId }),
      Aptitude.countDocuments({ user: userId }),
      Roadmap.findOne({ user: userId })
    ]);

    const topicsCompleted =
      roadmap?.completedTopics?.length || 0;

    res.status(200).json({
      success: true,
      stats: {
        notesCreated: notesCount,
        interviewsCompleted: interviewsCount,
        aptitudeAttempts: aptitudeCount,
        topicsCompleted,
        learningLevel: roadmap?.currentLevel || req.user.level,
        totalActivities:
          notesCount +
          interviewsCount +
          aptitudeCount +
          topicsCompleted
      }
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics"
    });
  }
};
