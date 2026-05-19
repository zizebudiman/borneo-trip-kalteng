import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'admin@borneotrip.com', password: 'admin123' });
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.login(form);
      localStorage.setItem('admin_token', res.data.token);
      localStorage.setItem('admin_user', JSON.stringify(res.data.admin));
      navigate('/');
    } catch (err) { setError(err.message); }
  };
  return <main className="login-page"><form onSubmit={submit} className="login-card"><div className="login-logo">B</div><h1>Admin BorneoTrip</h1><p>Masuk untuk mengelola destinasi, foto, event, booking, dan ulasan.</p>{error && <div className="alert error">{error}</div>}<label>Email<input value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label><button className="primary-btn">Login Admin</button></form></main>;
}
