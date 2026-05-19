import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { CalendarDays, FolderTree, Home, ImagePlus, LayoutDashboard, LogOut, Mail, MapPinned, Settings, Star } from 'lucide-react';

export default function AdminLayout() {
  const navigate = useNavigate();
  const logout = () => { localStorage.removeItem('admin_token'); localStorage.removeItem('admin_user'); navigate('/login'); };
  const menu = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/destinations', icon: ImagePlus, label: 'Destinasi' },
    { to: '/categories', icon: FolderTree, label: 'Kategori' },
    { to: '/regions', icon: MapPinned, label: 'Wilayah' },
    { to: '/events', icon: CalendarDays, label: 'Event' },
    { to: '/bookings', icon: Home, label: 'Booking' },
    { to: '/reviews', icon: Star, label: 'Ulasan' },
    { to: '/messages', icon: Mail, label: 'Pesan' },
    { to: '/settings', icon: Settings, label: 'Pengaturan' }
  ];
  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <div className="admin-brand"><span>B</span><b>BorneoTrip</b><small>Admin Panel</small></div>
        <nav>{menu.map(item => { const Icon = item.icon; return <NavLink key={item.to} to={item.to} end={item.to==='/'}><Icon size={18}/>{item.label}</NavLink>; })}</nav>
        <button onClick={logout} className="logout"><LogOut size={18}/>Logout</button>
      </aside>
      <section className="admin-main">
        <header className="topbar"><div><b>Web Admin</b><span>Kelola data yang langsung tampil di website user</span></div></header>
        <Outlet />
      </section>
    </div>
  );
}
