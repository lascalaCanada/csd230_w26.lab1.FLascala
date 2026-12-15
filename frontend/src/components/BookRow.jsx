import errorText from '../utils/errorText.js';
import ProductCard from './ProductCard.jsx';
import { useState } from 'react';

// One book row. It can show the book or an inline edit form
export default function BookRow({ book, onDelete, onUpdate, onAddToCart, cartPending, canManage }) {
  const [isEditing, setIsEditing] = useState(false);
  // The draft keeps the typed values until Save; the saved book (props) is never changed here
  const [draft, setDraft] = useState(book);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function beginEdit() {
    // Always start from the saved values, so a cancelled edit leaves nothing behind
    setDraft(book);
    setError(''); setIsEditing(true);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    // Copy the draft and change only the field that was typed
    setDraft(previous => ({ ...previous, [name]: value }));
  }

  async function handleSave(event) {
    event.preventDefault(); setError(''); setSaving(true);
    try {
      // Wait for the server: the editor closes only if the update was accepted
      await onUpdate(book.id, { ...draft, price: Number(draft.price), copies: Number(draft.copies) });
      setIsEditing(false);
    } catch (err) { setError(errorText(err)); }
    finally { setSaving(false); }
  }

  if (isEditing) return <form className="product-card editing" onSubmit={handleSave}>
    <label>Title<input name="title" value={draft.title ?? ''} onChange={handleChange} required /></label>
    <label>Author<input name="author" value={draft.author ?? ''} onChange={handleChange} required /></label>
    <label>Price<input name="price" type="number" min="0" step="0.01" value={draft.price} onChange={handleChange} required /></label>
    <label>Copies<input name="copies" type="number" min="0" step="1" value={draft.copies} onChange={handleChange} required /></label>
    <button className="btn btn-primary" disabled={saving}>Save</button>
    <button type="button" className="btn btn-secondary" disabled={saving} onClick={() => setIsEditing(false)}>Cancel</button>
    {error && <p role="alert">{error}</p>}
  </form>;

  return <ProductCard kind="book" icon="📘" title={book.title} subtitle={book.author} price={book.price} stock={book.copies}
    cartPending={cartPending} canManage={canManage}
    onAddToCart={() => onAddToCart(book.id)} onEdit={beginEdit} onDelete={() => onDelete(book.id)} />;
}
