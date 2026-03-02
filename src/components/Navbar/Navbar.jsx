import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>My Brand</Link>
        <div className={styles.links}>
          <a href="#hero">Home</a>
          <a href="#cards">Services</a>
          <a href="#events">Events</a>
          <Link to="/admin" className={styles.adminBtn}>Admin</Link>
        </div>
        <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        <a href="#hero" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#cards" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
        <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin Panel</Link>
      </div>
    </nav>
  );
}

export default Navbar;
