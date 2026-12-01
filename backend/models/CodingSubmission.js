
import mongoose from "mongoose";

const codingSubmissionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    problemTitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    language: {
      type: String,
      enum: ["javascript", "python", "java", "cpp"],
      required: true
    },
    code: {
      type: String,
      required: true,
      maxlength: 50000
    },
    status: {
      type: String,
      enum: ["Attempted", "Solved"],
      default: "Attempted"
    }
  },
  { timestamps: true }
);

const CodingSubmission = mongoose.model(
  "CodingSubmission",
  codingSubmissionSchema
);

export default CodingSubmission;
