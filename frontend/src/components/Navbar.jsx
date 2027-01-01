import { Menu, Search } from 'lucide-react';
export default function Navbar({ onMenu, title }) {
  return <header className="topbar"><button className="mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={22} /></button><h1>{title}</h1><div className="topbar-search"><Search size={17} /><span>Quick search</span></div></header>;
}
