
import { useEffect, useState } from "react";

import {
  Plus,
  Search,
  Trash2,
  Edit3,
  Save,
  X,
  FileText
} from "lucide-react";

import noteService from "../features/notes/noteService";
import ThemeToggle from "../components/common/ThemeToggle";

import "./Notes.css";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await noteService.getNotes();

      setNotes(data.notes || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load notes."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const resetForm = () => {
    setTitle("");
    setContent("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Please enter both title and content.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        const data = await noteService.updateNote(editingId, {
          title,
          content
        });

        setNotes((prev) =>
          prev.map((note) =>
            note._id === editingId ? data.note : note
          )
        );
      } else {
        const data = await noteService.createNote({
          title,
          content
        });

        setNotes((prev) => [data.note, ...prev]);
      }

      resetForm();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save note."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note._id);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    try {
      await noteService.deleteNote(id);

      setNotes((prev) =>
        prev.filter((note) => note._id !== id)
      );

      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete note."
      );
    }
  };

  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="notes-page">

      {/* HEADER */}
      <header className="notes-header">

        <div>
          <span className="notes-label">
            YOUR KNOWLEDGE SPACE
          </span>

          <h1>AI Notes Maker</h1>

          <p>
            Create, organize and manage your study notes.
          </p>
        </div>

        <div className="notes-header-actions">

          <ThemeToggle />

          <div className="notes-count">
            <FileText size={20} />
            <span>{notes.length} Notes</span>
          </div>

        </div>

      </header>

      {error && (
        <div className="notes-error">
          {error}
        </div>
      )}

      {/* CREATE / EDIT NOTE */}
      <form
        className="note-form"
        onSubmit={handleSubmit}
      >

        <h2>
          {editingId ? "Edit Note" : "Create New Note"}
        </h2>

        <input
          type="text"
          placeholder="Enter note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={150}
        />

        <textarea
          placeholder="Write your study notes here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
        />

        <div className="note-form-actions">

          <button type="submit" disabled={saving}>
            <Save size={17} />

            {saving
              ? "Saving..."
              : editingId
              ? "Update Note"
              : "Save Note"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
            >
              <X size={17} />
              Cancel
            </button>
          )}

        </div>

      </form>

      {/* NOTES LIST HEADER */}
      <div className="notes-list-header">

        <div>
          <h2>My Notes</h2>
          <p>All your saved study notes</p>
        </div>

        <div className="notes-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

      </div>

      {/* NOTES */}
      {loading ? (

        <p className="notes-message">
          Loading your notes...
        </p>

      ) : filteredNotes.length === 0 ? (

        <div className="notes-empty">
          <FileText size={40} />
          <h3>No notes found</h3>
          <p>Create your first study note above.</p>
        </div>

      ) : (

        <div className="notes-grid">

          {filteredNotes.map((note) => (
            <article
              className="note-card"
              key={note._id}
            >

              <div className="note-card-top">

                <FileText size={20} />

                <div>

                  <button
                    type="button"
                    onClick={() => handleEdit(note)}
                    aria-label="Edit note"
                  >
                    <Edit3 size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(note._id)}
                    aria-label="Delete note"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>

              <h3>{note.title}</h3>

              <p>{note.content}</p>

              <span className="note-date">
                {new Date(note.updatedAt).toLocaleDateString()}
              </span>

            </article>
          ))}

        </div>

      )}

    </div>
  );
}

export default Notes;
