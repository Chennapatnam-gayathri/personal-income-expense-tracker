import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Notification from '../components/Notification';

export default function Register() {
  const { user, register } = useAuth();
  const [form, setForm] = useState({ name:'', email:'', password:'', confirmPassword:'' });
  const [error, setError] = useState('');
  if (user) return <Navigate to="/dashboard" replace />;

  async function submit(event) { event.preventDefault(); setError(''); if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; } try { await register(form); } catch (e) { setError(e.message); } }
  return <main className="auth-page"><section className="auth-brand"><div className="brand-mark large">F</div><h1>Finova</h1><p>Build a healthier financial habit.</p></section><section className="auth-panel"><div className="auth-card"><p className="eyebrow">Get started</p><h2>Create your account</h2><Notification message={error} /><form onSubmit={submit}><label>Full name<input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required /></label><label>Email address<input type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} required /></label><label>Password<input type="password" minLength="8" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} required /></label><label>Confirm password<input type="password" minLength="8" value={form.confirmPassword} onChange={(e)=>setForm({...form,confirmPassword:e.target.value})} required /></label><button className="primary-button full-button" type="submit">Create account</button></form><p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p></div></section></main>;
}
