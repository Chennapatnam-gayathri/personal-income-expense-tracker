import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Notification from '../components/Notification';

export default function Login() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  if (user) return <Navigate to="/dashboard" replace />;

  async function submit(event) { event.preventDefault(); setError(''); try { await login(form); } catch (e) { setError(e.message); } }
  return <main className="auth-page"><section className="auth-brand"><div className="brand-mark large">F</div><h1>Finova</h1><p>Personal finance, clearly managed.</p></section><section className="auth-panel"><div className="auth-card"><p className="eyebrow">Welcome back</p><h2>Sign in to your account</h2><Notification message={error} /><form onSubmit={submit}><label>Email address<input type="email" value={form.email} onChange={(e) => setForm({...form,email:e.target.value})} required /></label><label>Password<input type="password" value={form.password} onChange={(e) => setForm({...form,password:e.target.value})} required /></label><button className="primary-button full-button" type="submit">Sign in</button></form><p className="auth-switch">New here? <Link to="/register">Create an account</Link></p></div></section></main>;
}
