import React, { useState, useEffect } from 'react';
import { useCms } from '../../context/CmsContext.jsx';
import styles from './HeroSlider.module.css';

function HeroSlider() {
  const { data } = useCms();
  const activeSliders = data.sliders.filter((s) => s.active);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (activeSliders.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeSliders.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeSliders.length]);

  // Reset current if it exceeds length
  useEffect(() => {
    if (current >= activeSliders.length) setCurrent(0);
  }, [activeSliders.length, current]);

  if (activeSliders.length === 0) {
    return <div className={styles.empty}>No active sliders</div>;
  }

  const goTo = (index) => setCurrent(index);
  const prev = () => setCurrent((c) => (c === 0 ? activeSliders.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c + 1) % activeSliders.length);

  return (
    <div id="hero" className={styles.slider}>
      {activeSliders.map((slide, i) => (
        <div key={slide.id} className={`${styles.slide} ${i === current ? styles.active : ''}`}>
          <img src={slide.image} alt={slide.title} className={styles.slideImage} />
          <div className={styles.slideContent}>
            <h1 className={styles.slideTitle}>{slide.title}</h1>
            <p className={styles.slideSubtitle}>{slide.subtitle}</p>
            {slide.buttonText && (
              <a href={slide.link || '#'} className={styles.slideBtn}>
                {slide.buttonText}
              </a>
            )}
          </div>
        </div>
      ))}
      {activeSliders.length > 1 && (
        <>
          <div className={styles.arrows}>
            <button className={styles.arrow} onClick={prev}>‹</button>
            <button className={styles.arrow} onClick={next}>›</button>
          </div>
          <div className={styles.dots}>
            {activeSliders.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === current ? styles.active : ''}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default HeroSlider;
