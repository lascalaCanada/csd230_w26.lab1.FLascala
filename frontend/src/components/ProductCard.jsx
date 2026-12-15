// One product card shared by books, laptops and magazines, so all three look and behave the same.
// It only shows data and calls the functions it receives; it owns no state.
export default function ProductCard({ kind, icon, title, subtitle, details, price, stock, cartPending, canManage, onAddToCart, onEdit, onDelete }) {
  return <article className={`product-card product-${kind}`}>
    {/* The icon is decoration only, so screen readers skip it */}
    <div className="product-cover" aria-hidden="true">{icon}</div>
    <div className="product-body">
      <h3 className="product-title">{title}</h3>
      {subtitle && <p className="product-subtitle">{subtitle}</p>}
      {details && <p className="product-details">{details}</p>}
      <p className="product-price">${Number(price).toFixed(2)}</p>
      <p className="product-stock">{stock > 0 ? `${stock} in stock` : 'Out of stock'}</p>
    </div>
    <div className="product-actions">
      <button className="btn btn-primary" disabled={cartPending} onClick={onAddToCart}>Add to cart</button>
      {/* Edit and Delete are only for administrators; Add to cart stays for both roles */}
      {canManage && <button className="btn btn-secondary" onClick={onEdit}>Edit</button>}
      {canManage && <button className="btn btn-danger" onClick={onDelete}>Delete</button>}
    </div>
  </article>;
}
