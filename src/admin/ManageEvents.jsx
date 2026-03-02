import React, { useState } from 'react';
import { useCms } from '../context/CmsContext.jsx';
import styles from './Admin.module.css';

function ManageEvents() {
  const { data, addEvent, updateEvent, deleteEvent } = useCms();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [alert, setAlert] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', startDate: '', endDate: '', image: '', active: true,
  });

  const resetForm = () => {
    setForm({ title: '', description: '', startDate: '', endDate: '', image: '', active: true });
    setEditing(null);
  };

  const openAdd = () => { resetForm(); setShowModal(true); };

  const openEdit = (event) => {
    setForm({ ...event });
    setEditing(event.id);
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
    if (!form.startDate || !form.endDate) {
      setAlert({ type: 'error', msg: 'Start and end dates are required.' });
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (editing) {
        updateEvent(editing, form);
        setAlert({ type: 'success', msg: 'Event updated!' });
      } else {
        addEvent(form);
        setAlert({ type: 'success', msg: 'Event added!' });
      }
      setSaving(false);
      setShowModal(false);
      resetForm();
      setTimeout(() => setAlert(null), 3000);
    }, 500);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      deleteEvent(id);
      setAlert({ type: 'success', msg: 'Event deleted.' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  const toggleActive = (event) => {
    updateEvent(event.id, { active: !event.active });
  };

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Manage Events</h1>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Event</button>
      </div>

      {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}

      <div className={styles.table}>
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Dates</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.events.length === 0 ? (
              <tr><td colSpan="5" className={styles.empty}>No events yet</td></tr>
            ) : (
              data.events.map((ev) => (
                <tr key={ev.id}>
                  <td>{ev.image && <img src={ev.image} alt="" className={styles.thumbnail} />}</td>
                  <td><strong>{ev.title}</strong></td>
                  <td><small>{ev.startDate} — {ev.endDate}</small></td>
                  <td><button className={`toggle ${ev.active ? 'active' : ''}`} onClick={() => toggleActive(ev)} /></td>
                  <td>
                    <div className={styles.actions}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(ev)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(ev.id)}>Delete</button>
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
            <h2 className={styles.modalTitle}>{editing ? 'Edit Event' : 'Add Event'}</h2>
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
                <label>Start Date *</label>
                <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
              </div>
              <div className="form-group">
                <label>End Date *</label>
                <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Banner Image</label>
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

export default ManageEvents;
