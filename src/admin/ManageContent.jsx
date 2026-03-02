import React, { useState } from 'react';
import { useCms } from '../context/CmsContext.jsx';
import styles from './Admin.module.css';

function ManageContent() {
  const { data, updateHomepage } = useCms();
  const [form, setForm] = useState({ ...data.homepage });
  const [alert, setAlert] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.heading.trim()) {
      setAlert({ type: 'error', msg: 'Heading is required.' });
      return;
    }
    setSaving(true);
    setTimeout(() => {
      updateHomepage(form);
      setSaving(false);
      setAlert({ type: 'success', msg: 'Content updated!' });
      setTimeout(() => setAlert(null), 3000);
    }, 500);
  };

  return (
    <div>
      <h1 className={styles.title}>Manage Homepage Content</h1>
      {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}
      <div className={styles.modalContent} style={{ position: 'static', maxWidth: '600px', boxShadow: 'none', border: '1px solid var(--color-border)' }}>
        <form onSubmit={handleSubmit} className={saving ? styles.saving : ''}>
          <div className="form-group">
            <label>Main Heading *</label>
            <input value={form.heading} onChange={(e) => setForm({ ...form, heading: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Subheading</label>
            <input value={form.subheading} onChange={(e) => setForm({ ...form, subheading: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary">{saving ? 'Saving...' : 'Save Changes'}</button>
        </form>
      </div>
    </div>
  );
}

export default ManageContent;
