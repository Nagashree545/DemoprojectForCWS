import React from 'react';
import { useCms } from '../context/CmsContext.jsx';
import styles from './Dashboard.module.css';

function Dashboard() {
  const { data } = useCms();

  const stats = [
    { icon: '🖼️', label: 'Total Sliders', value: data.sliders.length },
    { icon: '🃏', label: 'Total Cards', value: data.cards.length },
    { icon: '📅', label: 'Total Events', value: data.events.length },
    { icon: '✅', label: 'Active Items', value: data.sliders.filter(s => s.active).length + data.cards.filter(c => c.active).length + data.events.filter(e => e.active).length },
  ];

  return (
    <div>
      <h1 className={styles.title}>Dashboard</h1>
      <div className={styles.grid}>
        {stats.map((s, i) => (
          <div key={i} className={styles.statCard}>
            <div className={styles.statIcon}>{s.icon}</div>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>
      <div className={styles.welcome}>
        <h3>Welcome to the Admin Panel</h3>
        <p>Use the sidebar to manage your website content. All changes are saved automatically to localStorage and will reflect immediately on the homepage.</p>
      </div>
    </div>
  );
}

export default Dashboard;
