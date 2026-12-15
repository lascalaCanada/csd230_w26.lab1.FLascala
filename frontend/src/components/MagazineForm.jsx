import errorText from '../utils/errorText.js';
import useAuth from '../hooks/useAuth.js';
import api from '../api/client.js';
import { useState } from 'react';

// Controlled form for a new magazine (same pattern as BookForm)
export default function MagazineForm({ onMagazineAdded }) {
  const { token } = useAuth();
  // True only while the same login that opened this form is still active
  const isCurrent = () => localStorage.getItem('token') === token;
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [copies, setCopies] = useState(1);
  const [orderQty, setOrderQty] = useState(1);
  const [currentIssue, setCurrentIssue] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); setError(''); setSaving(true);
    try {
      // currentIssue is sent as typed (a local date-time like 2026-11-07T09:30:15), without timezone
      const response = await api.post('/magazines', {
        title, price: Number(price), copies: Number(copies),
        orderQty: Number(orderQty), currentIssue
      });
      // A response that arrives after logout or after another login is ignored
      if (!isCurrent()) return;
      onMagazineAdded(response.data);
      setTitle(''); setPrice(''); setCopies(1); setOrderQty(1); setCurrentIssue('');
    } catch (err) { if (isCurrent()) setError(errorText(err)); }
    finally { if (isCurrent()) setSaving(false); }
  }

  return <form onSubmit={handleSubmit}>
    <h2>Add New Magazine</h2>
    <label>Title<input value={title} onChange={e => setTitle(e.target.value)} required /></label>
    <label>Price<input type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required /></label>
    <label>Copies<input type="number" min="0" step="1" value={copies} onChange={e => setCopies(e.target.value)} required /></label>
    <label>Order Quantity<input type="number" min="0" step="1" value={orderQty} onChange={e => setOrderQty(e.target.value)} required /></label>
    <label>Current Issue<input type="datetime-local" step="1" value={currentIssue} onChange={e => setCurrentIssue(e.target.value)} required /></label>
    <button className="btn btn-primary" disabled={saving}>Save Magazine</button>
    {error && <p role="alert">{error}</p>}
  </form>;
}
