import { NavLink } from 'react-router-dom';
import { LayoutDashboard, WalletCards, ReceiptText, ArrowLeftRight, CalendarRange, CalendarDays, PiggyBank, Tags, UserRound, LogOut, X } from 'lucide-react';
import useAuth from '../hooks/useAuth';

const items = [
  ['/dashboard', LayoutDashboard, 'Dashboard'], ['/income', WalletCards, 'Income'], ['/expenses', ReceiptText, 'Expenses'], ['/transactions', ArrowLeftRight, 'Transactions'], ['/monthly-reports', CalendarRange, 'Monthly Reports'], ['/yearly-reports', CalendarDays, 'Yearly Reports'], ['/savings', PiggyBank, 'Savings Tracker'], ['/categories', Tags, 'Categories'], ['/profile', UserRound, 'Profile']
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  return <aside className={`sidebar ${open ? 'open' : ''}`}><div className="brand"><div className="brand-mark"><PiggyBank size={20} /></div><span>Finova</span><button className="sidebar-close" onClick={onClose} aria-label="Close navigation"><X size={20} /></button></div><nav>{items.map(([path, Icon, label]) => <NavLink key={path} to={path} onClick={onClose}><Icon size={19} /><span>{label}</span></NavLink>)}</nav><button className="logout-button" onClick={logout}><LogOut size={19} /><span>Logout</span></button><div className="sidebar-user"><div className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</div><div><strong>{user?.name}</strong><small>{user?.email}</small></div></div></aside>;
}
