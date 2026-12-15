import BookRow from '../components/BookRow.jsx';

// Only displays the books it receives from App (App owns the list state)
export default function BookListPage({ books, loading, error, onDelete, onUpdate, onAddToCart, cartPending, canManage }) {
  if (loading) return <p className="muted">Loading books...</p>;
  return <section aria-label="Book inventory">
    <h2 className="page-title">Books</h2>
    {error && <p role="alert">{error}</p>}
    {!error && books.length === 0 && <p>No books yet.</p>}
    <div className="product-grid">
      {/* The database id is a stable key, so React can match each row between renders */}
      {books.map(book => <BookRow key={book.id} book={book} onDelete={onDelete} onUpdate={onUpdate} onAddToCart={onAddToCart} cartPending={cartPending} canManage={canManage} />)}
    </div>
  </section>;
}
