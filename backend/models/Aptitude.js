import mongoose from "mongoose";

const aptitudeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    category: {
      type: String,
      enum: ["Quantitative", "Logical", "Verbal"],
      required: true
    },

    totalQuestions: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Total questions must be a whole number"
      }
    },

    correctAnswers: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Correct answers must be a whole number"
      }
    },

    score: {
      type: Number,
      required: true,
      min: 0
    },

    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    }
  },
  { timestamps: true }
);

// Validate quiz result consistency
aptitudeSchema.pre("validate", function () {
  if (this.correctAnswers > this.totalQuestions) {
    this.invalidate(
      "correctAnswers",
      "Correct answers cannot exceed total questions"
    );
  }

  if (this.score > this.totalQuestions) {
    this.invalidate(
      "score",
      "Score cannot exceed total questions"
    );
  }
});

const Aptitude = mongoose.model("Aptitude", aptitudeSchema);

export default Aptitude;