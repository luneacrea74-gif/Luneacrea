import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  // Cacher le header sur les pages d'auth
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  const getNavLinkClass = (path: string) => {
    const baseClass = 'nav-link';
    return location.pathname === path ? `${baseClass} active` : baseClass;
  };

  return (
    <header className="header">
      <div className="header-container">
        <button 
          className="menu-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link to="/" className="logo">
          <img src="/logo.svg" alt="Lunea Créa" className="logo-img" />
        </Link>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" className={getNavLinkClass('/')}>Accueil</Link>
          <Link to="/pampilles" className={getNavLinkClass('/pampilles')}>Pampilles</Link>
          <Link to="/bijoux" className={getNavLinkClass('/bijoux')}>Bijoux</Link>
          <Link to="/nouveautes" className={getNavLinkClass('/nouveautes')}>Nouveautés</Link>
          <Link to="/a-propos" className={getNavLinkClass('/a-propos')}>À propos</Link>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Rechercher">
            <Search size={20} />
          </button>
          
          {isAuthenticated ? (
            <Link to="/dashboard" className="icon-btn" aria-label="Mon compte">
              <div className="user-avatar-small">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </div>
            </Link>
          ) : (
            <Link to="/login" className="icon-btn" aria-label="Connexion">
              <User size={20} />
            </Link>
          )}
          
          <button className="icon-btn cart-btn" aria-label="Panier">
            <ShoppingBag size={20} />
            <span className="cart-badge">0</span>
          </button>
        </div>
      </div>
    </header>
  );
}
