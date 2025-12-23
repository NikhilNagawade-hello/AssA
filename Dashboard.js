import React, { useState, useEffect } from 'react';
import { useAuth } from '../services/auth';
import { notesApi } from '../services/api';
import CreateNote from '../components/CreateNote';
import NotesList from '../components/NotesList';

function Dashboard() {
  const { user, logout } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [noteLimit, setNoteLimit] = useState(3);

  useEffect(() => {
    notesApi.getAll().then(res => {
      setNotes(res.data);
      setLoading(false);
    });
  }, []);

  const handleCreate = (newNote) => {
    setNotes([...notes, newNote]);
    if (notes.length >= noteLimit - 1) alert('Free plan limit reached');
  };

  return (
    <div>
      <h1>{user.tenant.name} Notes ({notes.length}/{noteLimit})</h1>
      <button onClick={logout}>Logout</button>
      {user.role === 'admin' && <a href="/admin">Admin Panel</a>}
      <CreateNote onCreate={handleCreate} />
      <NotesList notes={notes} setNotes={setNotes} />
    </div>
  );
}

export default Dashboard;
