// Only displays the cart that App holds and calls onRemove; it never loads or owns the cart.
export default function CartPage({ cart, loading, error, pending, onRemove }) {
  const products = cart?.products ?? [];
  // The total is only for the screen; the server keeps the real prices
  const total = products.reduce((sum, product) => sum + Number(product.price), 0);
  return <section aria-label="Your cart">
    <h2 className="page-title">Your cart</h2>
    {loading && <p className="muted">Loading cart...</p>}
    {error && <p role="alert">{error}</p>}
    {/* The same message covers "no cart yet" (cart is null) and "cart with no products" */}
    {!loading && !error && products.length === 0 && <p className="muted">Your cart is empty.</p>}
    <div className="cart-list">
      {products.map(product => <article className="cart-item" key={product.id}>
        <div>
          {/* Not every product is a Book: use the first label that exists, then a fallback */}
          <h3>{product.title || product.description || `${product.productType || 'Product'} #${product.id}`}</h3>
          <p>${Number(product.price).toFixed(2)}</p>
        </div>
        <button className="btn btn-danger" disabled={pending} onClick={() => onRemove(product.id)}>Remove</button>
      </article>)}
    </div>
    {products.length > 0 && <p className="cart-total"><span>Total</span><strong>${total.toFixed(2)}</strong></p>}
  </section>;
}
