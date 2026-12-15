import LaptopRow from '../components/LaptopRow.jsx';

// Only displays the laptops it receives from App (App owns the list state)
export default function LaptopListPage({ laptops, loading, error, onDelete, onUpdate, onAddToCart, cartPending, canManage }) {
  if (loading) return <p className="muted">Loading laptops...</p>;
  return <section aria-label="Laptop inventory">
    <h2 className="page-title">Laptops</h2>
    {error && <p role="alert">{error}</p>}
    {!error && laptops.length === 0 && <p>No laptops yet.</p>}
    <div className="product-grid">
      {laptops.map(laptop => <LaptopRow key={laptop.id} laptop={laptop} onDelete={onDelete} onUpdate={onUpdate} onAddToCart={onAddToCart} cartPending={cartPending} canManage={canManage} />)}
    </div>
  </section>;
}
