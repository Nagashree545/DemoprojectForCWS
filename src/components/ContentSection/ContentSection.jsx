import React from 'react';
import { useCms } from '../../context/CmsContext.jsx';
import styles from './ContentSection.module.css';

function ContentSection() {
  const { data } = useCms();
  if (!data || !data.homepage) {
    return null; 
  }
  const { heading, subheading, description } = data.homepage;

  return (
    <section id="content" className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>{heading}</h2>
        <p className={styles.subheading}>{subheading}</p>
        <p className={styles.description}>{description}</p>
      </div>
    </section>
  );
}

export default ContentSection;
