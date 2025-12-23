

import React from 'react';
import { notesApi } from '../services/api';

function NotesList({ notes, setNotes }) {
  const handleDelete = async (id) => {
    await notesApi.delete(id);
    setNotes(notes.filter(note => note._id !== id));
  };

  const handleUpdate = async (id, updatedData) => {
    const updatedNote = await notesApi.update(id, updatedData);
    setNotes(notes.map(note => note._id === id ? updatedNote.data : note));
  };

  return (
    <ul>
      {notes.map(note => (
        <li key={note._id}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => handleDelete(note._id)}>Delete</button>
          {/* Add edit form here */}
        </li>
      ))}
    </ul>
  );
}

export default NotesList;
