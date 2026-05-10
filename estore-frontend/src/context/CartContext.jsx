import { createContext, useContext, useState, useEffect } from 'react';
import { getCartDetails } from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { cartId } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  const loadCart = async () => {
    if (!cartId) {
      setCartItems([]);
      setTotal(0);
      return;
    }
    try {
      const data = await getCartDetails(cartId);
      setCartItems(data.items || []);
      setTotal(data.totalAmount || 0);
    } catch (error) {
      setCartItems([]);
      setTotal(0);
    }
  };

  useEffect(() => {
    loadCart();
  }, [cartId]);

  return (
    <CartContext.Provider value={{ cartItems, total, loadCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);