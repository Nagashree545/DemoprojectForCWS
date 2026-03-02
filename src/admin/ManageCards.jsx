import React, { useState } from 'react';
import { useCms } from '../context/CmsContext.jsx';
import styles from './Admin.module.css';

function ManageCards() {
  const { data, addCard, updateCard, deleteCard } = useCms();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [alert, setAlert] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', buttonText: '', buttonLink: '', image: '', active: true,
  });

  const resetForm = () => {
    setForm({ title: '', description: '', buttonText: '', buttonLink: '', image: '', active: true });
    setEditing(null);
  };

  const openAdd = () => { resetForm(); setShowModal(true); };

  const openEdit = (card) => {
    setForm({ ...card });
    setEditing(card.id);
    setShowModal(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setForm((prev) => ({ ...prev, image: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setAlert({ type: 'error', msg: 'Title is required.' });
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (editing) {
        updateCard(editing, form);
        setAlert({ type: 'success', msg: 'Card updated!' });
      } else {
        addCard(form);
        setAlert({ type: 'success', msg: 'Card added!' });
      }
      setSaving(false);
      setShowModal(false);
      resetForm();
      setTimeout(() => setAlert(null), 3000);
    }, 500);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this card?')) {
      deleteCard(id);
      setAlert({ type: 'success', msg: 'Card deleted.' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  const toggleActive = (card) => {
    updateCard(card.id, { active: !card.active });
  };

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Manage Cards</h1>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Card</button>
      </div>

      {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}

      <div className={styles.table}>
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.cards.length === 0 ? (
              <tr><td colSpan="4" className={styles.empty}>No cards yet</td></tr>
            ) : (
              data.cards.map((c) => (
                <tr key={c.id}>
                  <td>{c.image && <img src={c.image} alt="" className={styles.thumbnail} />}</td>
                  <td><strong>{c.title}</strong><br /><small style={{ color: 'var(--color-text-light)' }}>{c.description?.substring(0, 60)}...</small></td>
                  <td><button className={`toggle ${c.active ? 'active' : ''}`} onClick={() => toggleActive(c)} /></td>
                  <td>
                    <div className={styles.actions}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(c)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modal}>
          <div className={styles.modalOverlay} onClick={() => setShowModal(false)} />
          <div className={`${styles.modalContent} ${saving ? styles.saving : ''}`}>
            <h2 className={styles.modalTitle}>{editing ? 'Edit Card' : 'Add Card'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Button Text</label>
                <input value={form.buttonText} onChange={(e) => setForm({ ...form, buttonText: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Button Link</label>
                <input value={form.buttonLink} onChange={(e) => setForm({ ...form, buttonLink: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Image</label>
                <input type="file" accept="image/*" onChange={handleImageUpload} />
                {form.image && <img src={form.image} alt="Preview" className={styles.imagePreview} />}
              </div>
              <div className={styles.modalActions}>
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{saving ? 'Saving...' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageCards;
