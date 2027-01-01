import { useState } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import useAuth from './hooks/useAuth';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Loading from './components/Loading';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Income from './pages/Income';
import Expenses from './pages/Expenses';
import Transactions from './pages/Transactions';
import MonthlyReports from './pages/MonthlyReports';
import YearlyReports from './pages/YearlyReports';
import Savings from './pages/Savings';
import Categories from './pages/Categories';
import Profile from './pages/Profile';

function ProtectedLayout() {
  const { user, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  if (loading) return <Loading label="Starting Finova" />;
  if (!user) return <Navigate to="/login" replace />;
  const title = window.location.pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-', ' ') || 'Dashboard';
  return <div className="app-shell"><Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} /><div className="main-area"><Navbar onMenu={() => setMenuOpen(true)} title={title.replace(/\b\w/g, (letter) => letter.toUpperCase())}/><main className="page-content"><Outlet /></main></div>{menuOpen && <button className="sidebar-overlay" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}</div>;
}

function ProtectedRoutes() {
  return <ProtectedLayout />;
}

function AppRoutes() {
  return <Routes><Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} /><Route element={<ProtectedRoutes />}><Route path="/dashboard" element={<Dashboard />} /><Route path="/income" element={<Income />} /><Route path="/expenses" element={<Expenses />} /><Route path="/transactions" element={<Transactions />} /><Route path="/monthly-reports" element={<MonthlyReports />} /><Route path="/yearly-reports" element={<YearlyReports />} /><Route path="/savings" element={<Savings />} /><Route path="/categories" element={<Categories />} /><Route path="/profile" element={<Profile />} /></Route><Route path="*" element={<Navigate to="/dashboard" replace />} /></Routes>;
}

export default function App() {
  return <AuthProvider><AppRoutes /></AuthProvider>;
}
