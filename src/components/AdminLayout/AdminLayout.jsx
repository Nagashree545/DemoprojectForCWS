import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useCms } from '../../context/CmsContext.jsx';
import styles from './AdminLayout.module.css';

function AdminLayout() {
  const { logout } = useCms();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const closeSidebar = () => setSidebarOpen(false);

  const linkClass = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.active : ''}`;

  return (
    <div className={styles.layout}>
      <button className={styles.mobileToggle} onClick={() => setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? '✕' : '☰'}
      </button>
      <div className={`${styles.overlay} ${sidebarOpen ? styles.open : ''}`} onClick={closeSidebar} />
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>CMS Pro</div>
          <div className={styles.logoSub}>Admin Panel</div>
        </div>
        <nav className={styles.nav}>
          <NavLink to="/admin" end className={linkClass} onClick={closeSidebar}>
            <span className={styles.navIcon}>📊</span> Dashboard
          </NavLink>
          <NavLink to="/admin/sliders" className={linkClass} onClick={closeSidebar}>
            <span className={styles.navIcon}>🖼️</span> Sliders
          </NavLink>
          <NavLink to="/admin/content" className={linkClass} onClick={closeSidebar}>
            <span className={styles.navIcon}>📝</span> Homepage Content
          </NavLink>
          <NavLink to="/admin/cards" className={linkClass} onClick={closeSidebar}>
            <span className={styles.navIcon}>🃏</span> Cards
          </NavLink>
          <NavLink to="/admin/events" className={linkClass} onClick={closeSidebar}>
            <span className={styles.navIcon}>📅</span> Events
          </NavLink>
        </nav>
        <div className={styles.logoutBtn}>
          <button className={styles.navLink} onClick={handleLogout} style={{ width: '100%' }}>
            <span className={styles.navIcon}>🚪</span> Logout
          </button>
        </div>
      </aside>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
