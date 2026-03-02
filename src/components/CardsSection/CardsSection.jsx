import React from 'react';
import { useCms } from '../../context/CmsContext.jsx';
import styles from './CardsSection.module.css';

function CardsSection() {
  const { data } = useCms();
  const activeCards = data.cards.filter((c) => c.active);

  if (activeCards.length === 0) {
    return <div className={styles.empty}>No services to display</div>;
  }

  return (
    <section id="cards" className={styles.section}>
      <h2 className={styles.sectionTitle}>Our Services</h2>
      <div className={styles.grid}>
        {activeCards.map((card) => (
          <div key={card.id} className={styles.card}>
            {card.image && <img src={card.image} alt={card.title} className={styles.cardImage} />}
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc}>{card.description}</p>
              {card.buttonText && (
                <a href={card.buttonLink || '#'} className={styles.cardBtn}>
                  {card.buttonText}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CardsSection;
