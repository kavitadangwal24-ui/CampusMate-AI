import mongoose from "mongoose";
import Note from "../models/Note.js";

// CREATE NOTE
export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      !title.trim() ||
      !content.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required"
      });
    }

    const note = await Note.create({
      user: req.user._id,
      title: title.trim(),
      content: content.trim()
    });

    return res.status(201).json({
      success: true,
      message: "Note created successfully",
      note
    });

  } catch (error) {
    console.error("Create Note Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create note"
    });
  }
};

// GET ALL NOTES
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      notes
    });

  } catch (error) {
    console.error("Get Notes Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch notes"
    });
  }
};

// UPDATE NOTE
export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID"
      });
    }

    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      !title.trim() ||
      !content.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required"
      });
    }

    const note = await Note.findOneAndUpdate(
      {
        _id: id,
        user: req.user._id
      },
      {
        title: title.trim(),
        content: content.trim()
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note updated successfully",
      note
    });

  } catch (error) {
    console.error("Update Note Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update note"
    });
  }
};

// DELETE NOTE
export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID"
      });
    }

    const note = await Note.findOneAndDelete({
      _id: id,
      user: req.user._id
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note deleted successfully"
    });

  } catch (error) {
    console.error("Delete Note Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete note"
    });
  }
};