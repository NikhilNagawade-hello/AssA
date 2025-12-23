import React, { useState } from 'react';
import { notesApi } from '../services/api';

function CreateNote({ onCreate }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const note = await notesApi.create({ title, content });
      onCreate(note.data);
      setTitle(''); setContent('');
    } catch (err) {
      alert('Failed to create note');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" required />
      <button type="submit">Add Note</button>
    </form>
  );
}

export default CreateNote;
