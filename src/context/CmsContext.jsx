import React, { createContext, useState, useEffect, useContext } from 'react';
import { defaultData } from '../utils/seedData';

const CmsContext = createContext();

const STORAGE_KEY = 'cms_data';
const AUTH_KEY = 'cms_auth';

function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.error('Failed to load data:', e);
  }
  return defaultData;
}

function loadAuth() {
  try {
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.error('Failed to load auth:', e);
  }
  return { isLoggedIn: false };
}

export function CmsProvider({ children }) {
  const [data, setData] = useState(loadData);
  const [auth, setAuth] = useState(loadAuth);

  // Sync data to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // Sync auth to localStorage
  useEffect(() => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
  }, [auth]);

  // Auth functions
  const login = (email, password) => {
    if (email === 'admin@example.com' && password === 'admin123') {
      setAuth({ isLoggedIn: true, email });
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuth({ isLoggedIn: false });
  };

  // Slider functions
  const updateSliders = (sliders) => setData((prev) => ({ ...prev, sliders }));
  const addSlider = (slider) =>
    setData((prev) => ({ ...prev, sliders: [...prev.sliders, { ...slider, id: Date.now().toString() }] }));
  const deleteSlider = (id) =>
    setData((prev) => ({ ...prev, sliders: prev.sliders.filter((s) => s.id !== id) }));
  const updateSlider = (id, updated) =>
    setData((prev) => ({
      ...prev,
      sliders: prev.sliders.map((s) => (s.id === id ? { ...s, ...updated } : s)),
    }));

  // Homepage functions
  const updateHomepage = (homepage) => setData((prev) => ({ ...prev, homepage }));

  // Card functions
  const addCard = (card) =>
    setData((prev) => ({ ...prev, cards: [...prev.cards, { ...card, id: Date.now().toString() }] }));
  const deleteCard = (id) =>
    setData((prev) => ({ ...prev, cards: prev.cards.filter((c) => c.id !== id) }));
  const updateCard = (id, updated) =>
    setData((prev) => ({
      ...prev,
      cards: prev.cards.map((c) => (c.id === id ? { ...c, ...updated } : c)),
    }));

  // Event functions
  const addEvent = (event) =>
    setData((prev) => ({ ...prev, events: [...prev.events, { ...event, id: Date.now().toString() }] }));
  const deleteEvent = (id) =>
    setData((prev) => ({ ...prev, events: prev.events.filter((e) => e.id !== id) }));
  const updateEvent = (id, updated) =>
    setData((prev) => ({
      ...prev,
      events: prev.events.map((e) => (e.id === id ? { ...e, ...updated } : e)),
    }));

  const value = {
    data,
    auth,
    login,
    logout,
    updateSliders,
    addSlider,
    deleteSlider,
    updateSlider,
    updateHomepage,
    addCard,
    deleteCard,
    updateCard,
    addEvent,
    deleteEvent,
    updateEvent,
  };

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  return useContext(CmsContext);
}
