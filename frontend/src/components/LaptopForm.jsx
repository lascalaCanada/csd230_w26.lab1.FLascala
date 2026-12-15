import errorText from '../utils/errorText.js';
import useAuth from '../hooks/useAuth.js';
import api from '../api/client.js';
import { useState } from 'react';

// Controlled form for a new laptop. Laptop has no title: its name is the "description" field
export default function LaptopForm({ onLaptopAdded }) {
  const { token } = useAuth();
  // True only while the same login that opened this form is still active
  const isCurrent = () => localStorage.getItem('token') === token;
  const [brand, setBrand] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [copies, setCopies] = useState(1);
  const [ramGb, setRamGb] = useState(8);
  const [storageGb, setStorageGb] = useState(256);
  const [processor, setProcessor] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); setError(''); setSaving(true);
    try {
      // The JSON names match the Java entity: brand, description, price, copies, ramGb, storageGb, processor
      const response = await api.post('/laptops', {
        brand, description, price: Number(price), copies: Number(copies),
        ramGb: Number(ramGb), storageGb: Number(storageGb), processor
      });
      // A response that arrives after logout or after another login is ignored
      if (!isCurrent()) return;
      // The saved laptop (with its new id) goes to App, which adds it to the list
      onLaptopAdded(response.data);
      setBrand(''); setDescription(''); setPrice(''); setCopies(1);
      setRamGb(8); setStorageGb(256); setProcessor('');
    } catch (err) { if (isCurrent()) setError(errorText(err)); }
    finally { if (isCurrent()) setSaving(false); }
  }

  return <form onSubmit={handleSubmit}>
    <h2>Add New Laptop</h2>
    <label>Brand<input value={brand} onChange={e => setBrand(e.target.value)} required /></label>
    <label>Description<input value={description} onChange={e => setDescription(e.target.value)} required /></label>
    <label>Processor<input value={processor} onChange={e => setProcessor(e.target.value)} required /></label>
    <label>Price<input type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required /></label>
    <label>Copies<input type="number" min="0" step="1" value={copies} onChange={e => setCopies(e.target.value)} required /></label>
    <label>RAM (GB)<input type="number" min="0" step="1" value={ramGb} onChange={e => setRamGb(e.target.value)} required /></label>
    <label>Storage (GB)<input type="number" min="0" step="1" value={storageGb} onChange={e => setStorageGb(e.target.value)} required /></label>
    <button className="btn btn-primary" disabled={saving}>Save Laptop</button>
    {error && <p role="alert">{error}</p>}
  </form>;
}
