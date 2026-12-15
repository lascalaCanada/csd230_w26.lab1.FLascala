import { NavLink, Link, useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth.js';

// NavLink changes the URL without reloading the page and marks the open page with the class "active".
// The bar stays visible because it is outside Routes
export default function NavBar({ cartCount }) {
  const { logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  return <header>
    <nav className="site-nav" aria-label="Main">
      <Link to="/" className="brand">Pagebyte</Link>
      <div className="nav-links">
        <NavLink to="/inventory">Books</NavLink>
        <NavLink to="/magazines">Magazines</NavLink>
        <NavLink to="/laptops" end>Laptops</NavLink>
        {/* Add links are only shown to administrators */}
        {isAdmin && <NavLink to="/add">Add Book</NavLink>}
        {isAdmin && <NavLink to="/laptops/add">Add Laptop</NavLink>}
      </div>
      <NavLink to="/cart" className="cart-link" aria-label={`Cart, ${cartCount} items`}>Cart<span className="badge">{cartCount}</span></NavLink>
      {/* Logout clears the token first, then goes to the login page */}
      <button className="btn btn-ghost" onClick={() => { logout(); navigate('/login', { replace: true }); }}>Logout</button>
    </nav>
  </header>;
}
