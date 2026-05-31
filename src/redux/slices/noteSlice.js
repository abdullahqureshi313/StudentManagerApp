import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  notes: [],
};

const noteSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: (state, action) => {
      state.notes.push(action.payload);
    },
    deleteNote: (state, action) => {
      state.notes = state.notes.filter((note) => note.id !== action.payload);
    },
    setNotes: (state, action) => {
      state.notes = action.payload;
    },
  },
});

export const { addNote, deleteNote, setNotes } = noteSlice.actions;
export default noteSlice.reducer;