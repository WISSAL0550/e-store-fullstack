import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          E-Store
        </Link>

        {/* Liens */}
        <div className="navbar-links">
          <Link to="/">Accueil</Link>
          <Link to="/catalog">Catalogue</Link>

          {user && (
            <>
              <Link to="/orders">Commandes</Link>
              <Link to="/profile">Profil</Link>
            </>
          )}
        </div>

        {/* Droite */}
        <div className="navbar-right">
          
          {/* Icône panier */}
          {user && (
            <Link to="/cart" className="cart-icon">
              🛒
              {cartItems.length > 0 && (
                <span className="cart-badge">
                  {cartItems.length}
                </span>
              )}
            </Link>
          )}

          {/* Auth */}
          {user ? (
            <div className="navbar-right">
              <span className="navbar-user">
                Bonjour, {user.firstName}
              </span>
              <button
                onClick={handleLogout}
                className="btn-logout"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <div className="navbar-right">
              <Link
                to="/login"
                className="btn-secondary"
              >
                Connexion
              </Link>
              <Link
                to="/register"
                className="btn-primary"
              >
                Inscription
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;