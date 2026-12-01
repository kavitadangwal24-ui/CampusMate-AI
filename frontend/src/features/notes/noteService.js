
import API from "../../services/api.js";

const getNotes = async () => {
  const response = await API.get("/notes");
  return response.data;
};

const createNote = async (noteData) => {
  const response = await API.post("/notes", noteData);
  return response.data;
};

const updateNote = async (id, noteData) => {
  const response = await API.put(`/notes/${id}`, noteData);
  return response.data;
};

const deleteNote = async (id) => {
  const response = await API.delete(`/notes/${id}`);
  return response.data;
};

const noteService = {
  getNotes,
  createNote,
  updateNote,
  deleteNote
};

export default noteService;
