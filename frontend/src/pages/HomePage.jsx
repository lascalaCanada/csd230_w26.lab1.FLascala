import { Link } from 'react-router';

// Home view for the "/" route: a short welcome and three doors into the store
export default function HomePage() {
  return <>
    <section className="hero">
      <p className="eyebrow">Books | Laptops | Magazines</p>
      <h1>Find your next favorite read, and the gear to enjoy it.</h1>
      <p className="hero-text">One small store for stories, ideas and the tools that help you work on them.</p>
      <div className="hero-actions">
        <Link className="btn btn-primary" to="/inventory">Browse books</Link>
        <Link className="btn btn-secondary" to="/laptops">Shop laptops</Link>
      </div>
    </section>
    <section className="category-grid" aria-label="Shop by category">
      <Link className="category-card" to="/inventory"><span className="icon" aria-hidden="true">📘</span><h3>Books</h3><p>Novels, guides and course reading.</p></Link>
      <Link className="category-card" to="/laptops"><span className="icon" aria-hidden="true">💻</span><h3>Laptops</h3><p>Compare processor, memory and storage.</p></Link>
      <Link className="category-card" to="/magazines"><span className="icon" aria-hidden="true">📰</span><h3>Magazines</h3><p>The latest issues, ready to order.</p></Link>
    </section>
  </>;
}
