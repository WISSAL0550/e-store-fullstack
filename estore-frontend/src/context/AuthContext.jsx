import { createContext, useContext, useState } from 'react';
import { createCart } from '../services/cartService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [cartId, setCartId] = useState(() => {
    return localStorage.getItem('cartId') || null;
  });

  const login = async (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));

    try {
      const cart = await createCart(userData.id);
      setCartId(cart.id);
      localStorage.setItem('cartId', cart.id);
    } catch (error) {
      console.error('Erreur création panier:', error);
    }
  };

  const logout = () => {
    setUser(null);
    setCartId(null);
    localStorage.removeItem('user');
    localStorage.removeItem('cartId');
  };

  return (
    <AuthContext.Provider value={{ user, cartId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);