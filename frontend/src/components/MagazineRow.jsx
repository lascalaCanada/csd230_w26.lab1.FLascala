import errorText from '../utils/errorText.js';
import ProductCard from './ProductCard.jsx';
import { useState } from 'react';

// One magazine row. The fields arrive as separate props (spread from the magazine object)
export default function MagazineRow({ id, title, price, copies, orderQty, currentIssue, onUpdate, onDelete, onAddToCart, cartPending, canManage }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState({ title, price, copies, orderQty, currentIssue });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function beginEdit() {
    setDraft({ title, price, copies, orderQty, currentIssue });
    setError(''); setIsEditing(true);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setDraft(previous => ({ ...previous, [name]: value }));
  }

  async function handleSave(event) {
    event.preventDefault(); setError(''); setSaving(true);
    try {
      await onUpdate(id, { ...draft, price: Number(draft.price),
        copies: Number(draft.copies), orderQty: Number(draft.orderQty) });
      setIsEditing(false);
    } catch (err) { setError(errorText(err)); }
    finally { setSaving(false); }
  }

  if (isEditing) return <form className="product-card editing" onSubmit={handleSave}>
    <label>Title<input name="title" value={draft.title ?? ''} onChange={handleChange} required /></label>
    <label>Price<input name="price" type="number" min="0" step="0.01" value={draft.price} onChange={handleChange} required /></label>
    <label>Copies<input name="copies" type="number" min="0" step="1" value={draft.copies} onChange={handleChange} required /></label>
    <label>Order Quantity<input name="orderQty" type="number" min="0" step="1" value={draft.orderQty} onChange={handleChange} required /></label>
    {/* ?? '' avoids a React warning when an old record has no current issue (null) */}
    <label>Current Issue<input name="currentIssue" type="datetime-local" step="1" value={draft.currentIssue ?? ''} onChange={handleChange} required /></label>
    <button className="btn btn-primary" disabled={saving}>Save</button>
    <button type="button" className="btn btn-secondary" disabled={saving} onClick={() => setIsEditing(false)}>Cancel</button>
    {error && <p role="alert">{error}</p>}
  </form>;

  return <ProductCard kind="magazine" icon="📰" title={title}
    subtitle={`Issue: ${currentIssue ? currentIssue.slice(0, 10) : 'not set'}`} details={`Order quantity: ${orderQty}`} price={price} stock={copies}
    cartPending={cartPending} canManage={canManage}
    onAddToCart={() => onAddToCart(id)} onEdit={beginEdit} onDelete={() => onDelete(id)} />;
}
