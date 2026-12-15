import errorText from '../utils/errorText.js';
import useAuth from '../hooks/useAuth.js';
import api from '../api/client.js';
import { useState, useEffect } from 'react';
import MagazineForm from '../components/MagazineForm.jsx';
import MagazineRow from '../components/MagazineRow.jsx';

// Owns the magazine list because the form and the rows live on the same page
export default function MagazineListPage({ onAddToCart, cartPending }) {
  const { token, isAdmin } = useAuth();
  // True only while the login that opened this page is still the active one
  const isCurrent = () => localStorage.getItem('token') === token;
  const [magazines, setMagazines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load the magazines once, when the component appears on the screen
  useEffect(() => {
    let active = true;
    api.get('/magazines')
      .then(response => { if (active && localStorage.getItem('token') === token) setMagazines(response.data); })
      .catch(err => { if (active && localStorage.getItem('token') === token) setError(errorText(err)); })
      .finally(() => { if (active && localStorage.getItem('token') === token) setLoading(false); });
    // Cleanup: an old response must not update a component that is gone
    return () => { active = false; };
  }, [token]);

  async function handleDeleteMagazine(id) {
    if (!window.confirm('Delete this magazine?')) return;
    setError('');
    try {
      await api.delete(`/magazines/${id}`);
      if (!isCurrent()) return;
      // The successful DELETE has no body, so there is no res.json() here.
      // filter builds a new array without the deleted magazine
      setMagazines(previous => previous.filter(magazine => magazine.id !== id));
    } catch (err) { if (isCurrent()) setError(errorText(err)); }
  }

  async function handleUpdateMagazine(id, data) {
    const response = await api.put(`/magazines/${id}`, data);
    if (!isCurrent()) return;
    const savedMagazine = response.data;
    // map builds a new array, replacing only the magazine with this id
    setMagazines(previous => previous.map(magazine => magazine.id === id ? savedMagazine : magazine));
  }

  return <section>
    <h2 className="page-title">Magazines</h2>
    {/* The add form is only shown to administrators */}
    {isAdmin && <MagazineForm onMagazineAdded={savedMagazine => { if (isCurrent()) setMagazines(previous => [...previous, savedMagazine]); }} />}
    {loading && <p className="muted">Loading magazines...</p>}
    {error && <p role="alert">{error}</p>}
    {!loading && !error && magazines.length === 0 && <p>No magazines yet.</p>}
    <div className="product-grid">
      {magazines.map(magazine => <MagazineRow key={magazine.id} {...magazine}
        onUpdate={handleUpdateMagazine} onDelete={handleDeleteMagazine} onAddToCart={onAddToCart} cartPending={cartPending} canManage={isAdmin} />)}
    </div>
  </section>;
}
