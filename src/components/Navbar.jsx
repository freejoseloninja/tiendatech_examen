import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar({ cartCount }) {
  const { user } = useAuth();
  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg navbar-dark container py-3">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <span className="brand-mark">T</span>
          <span>Tienda<span className="brand-light">Tech</span></span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavigation" aria-controls="mainNavigation" aria-expanded="false" aria-label="Abrir menú">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNavigation">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <NavLink className={linkClass} to="/">Catálogo</NavLink>
            <NavLink className={linkClass} to="/contacto">Contacto</NavLink>
            {user ? <NavLink className={linkClass} to="/panel">Panel</NavLink> : <NavLink className={linkClass} to="/login">Acceso</NavLink>}
            <NavLink className="btn btn-light btn-sm cart-nav ms-lg-2" to="/carrito">Carrito <span className="badge text-bg-primary ms-1">{cartCount}</span></NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}