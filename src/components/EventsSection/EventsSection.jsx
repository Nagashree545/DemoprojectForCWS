import React from 'react';
import { useCms } from '../../context/CmsContext.jsx';
import styles from './EventsSection.module.css';

function EventsSection() {
  const { data } = useCms();
  const today = new Date().toISOString().split('T')[0];

  const activeEvents = data.events.filter(
    (e) => e.active && e.endDate >= today
  );

  if (activeEvents.length === 0) {
    return <div className={styles.empty}>No upcoming events</div>;
  }

  return (
    <section id="events" className={styles.section}>
      <h2 className={styles.sectionTitle}>Events & Offers</h2>
      <div className={styles.grid}>
        {activeEvents.map((event) => (
          <div key={event.id} className={styles.event}>
            {event.image && (
              <img src={event.image} alt={event.title} className={styles.eventImage} />
            )}
            <div className={styles.eventBody}>
              <h3 className={styles.eventTitle}>{event.title}</h3>
              <p className={styles.eventDesc}>{event.description}</p>
              <p className={styles.eventDates}>
                {event.startDate} — {event.endDate}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EventsSection;
