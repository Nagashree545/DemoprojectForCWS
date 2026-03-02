import React, { useState } from 'react';
import { useCms } from '../context/CmsContext.jsx';
import styles from './Admin.module.css';

function ManageSliders() {
  const { data, addSlider, updateSlider, deleteSlider } = useCms();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [alert, setAlert] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', subtitle: '', buttonText: '', link: '', image: '', active: true,
  });

  const resetForm = () => {
    setForm({ title: '', subtitle: '', buttonText: '', link: '', image: '', active: true });
    setEditing(null);
  };

  const openAdd = () => { resetForm(); setShowModal(true); };

  const openEdit = (slider) => {
    setForm({ ...slider });
    setEditing(slider.id);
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
        updateSlider(editing, form);
        setAlert({ type: 'success', msg: 'Slider updated!' });
      } else {
        addSlider(form);
        setAlert({ type: 'success', msg: 'Slider added!' });
      }
      setSaving(false);
      setShowModal(false);
      resetForm();
      setTimeout(() => setAlert(null), 3000);
    }, 500);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this slider?')) {
      deleteSlider(id);
      setAlert({ type: 'success', msg: 'Slider deleted.' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  const toggleActive = (slider) => {
    updateSlider(slider.id, { active: !slider.active });
  };

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Manage Sliders</h1>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Slider</button>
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
            {data.sliders.length === 0 ? (
              <tr><td colSpan="4" className={styles.empty}>No sliders yet</td></tr>
            ) : (
              data.sliders.map((s) => (
                <tr key={s.id}>
                  <td>
                    {s.image && <img src={s.image} alt="" className={styles.thumbnail} />}
                  </td>
                  <td><strong>{s.title}</strong><br /><small style={{ color: 'var(--color-text-light)' }}>{s.subtitle}</small></td>
                  <td>
                    <button className={`toggle ${s.active ? 'active' : ''}`} onClick={() => toggleActive(s)} />
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(s)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id)}>Delete</button>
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
            <h2 className={styles.modalTitle}>{editing ? 'Edit Slider' : 'Add Slider'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Subtitle</label>
                <input value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Button Text</label>
                <input value={form.buttonText} onChange={(e) => setForm({ ...form, buttonText: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Link</label>
                <input value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} />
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

export default ManageSliders;
