
import mongoose from "mongoose";

const roadmapSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    completedTopics: {
      type: [String],
      default: []
    },
    currentLevel: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner"
    },
    targetRole: {
      type: String,
      default: "Full Stack Developer"
    }
  },
  {
    timestamps: true
  }
);

const Roadmap = mongoose.model("Roadmap", roadmapSchema);

export default Roadmap;
