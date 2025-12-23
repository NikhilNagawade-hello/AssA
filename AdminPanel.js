import React, { useState } from 'react';
import { useAuth } from '../services/auth';
import { adminApi } from '../services/api';
import { useNavigate } from 'react-router-dom';

function AdminPanel() {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleInvite = async (e) => {
    e.preventDefault();
    await adminApi.inviteUser(email);
    alert('User invited');
  };

  const handleUpgrade = async () => {
    await adminApi.upgradePlan();
    alert('Plan upgraded to Pro');
    navigate('/');
  };

  if (user.role !== 'admin') return <p>Access denied</p>;

  return (
    <div>
      <h1>Admin: {user.tenant.name}</h1>
      <form onSubmit={handleInvite}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Invite email" />
        <button type="submit">Invite User</button>
      </form>
      <button onClick={handleUpgrade}>Upgrade to Pro</button>
    </div>
  );
}

export default AdminPanel;
