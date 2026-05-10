// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { getCartDetails, updateCartItem, removeCartItem } from '../services/cartService';
// import { createOrder } from '../services/orderService';
// import { useAuth } from '../context/AuthContext';
// import { useCart } from '../context/CartContext';

// const CartPage = () => {
//   const { user, cartId } = useAuth();
//   const { loadCart } = useCart();
//   const navigate = useNavigate();

//   const [cart, setCart] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [ordering, setOrdering] = useState(false);
//   const [message, setMessage] = useState('');
//   const [messageType, setMessageType] = useState('');

//   const fetchCart = async () => {
//     try {
//       const data = await getCartDetails(cartId);
//       setCart(data);
//     } catch (error) {
//       console.error('Erreur panier:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (cartId) fetchCart();
//   }, [cartId]);

//   const handleUpdateQuantity = async (cartItemId, newQuantity) => {
//     if (newQuantity < 1) return;
//     try {
//       await updateCartItem(cartItemId, newQuantity);
//       await fetchCart();
//       await loadCart();
//     } catch (error) {
//       setMessage('Erreur lors de la modification');
//       setMessageType('error');
//       setTimeout(() => setMessage(''), 3000);
//     }
//   };

//   const handleRemoveItem = async (cartItemId) => {
//     try {
//       await removeCartItem(cartItemId);
//       await fetchCart();
//       await loadCart();
//     } catch (error) {
//       setMessage('Erreur lors de la suppression');
//       setMessageType('error');
//       setTimeout(() => setMessage(''), 3000);
//     }
//   };

//   const handleOrder = async () => {
//     if (!cart?.items || cart.items.length === 0) {
//       setMessage('Votre panier est vide');
//       setMessageType('error');
//       setTimeout(() => setMessage(''), 3000);
//       return;
//     }

//     setOrdering(true);
//     try {
//       await createOrder(cartId);
//       await loadCart();
//       setMessage('Commande validée avec succès !');
//       setMessageType('success');
//       setTimeout(() => navigate('/orders'), 2000);
//     } catch (error) {
//       setMessage('Erreur lors de la commande');
//       setMessageType('error');
//     } finally {
//       setOrdering(false);
//       setTimeout(() => setMessage(''), 3000);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="cart-page cart-page-center">
//         <p className="detail-status-text">Chargement...</p>
//       </div>
//     );
//   }

//   const items = cart?.items || [];
//   const total = cart?.totalAmount || 0;

//   return (
//     <div className="cart-page">
//       <div className="cart-container">

//         <h1 className="cart-title">
//           Mon Panier
//         </h1>

//         {/* Message */}
//         {message && (
//           <div className={`alert ${messageType === 'success' ? 'alert-success' : 'alert-error'}`}>
//             {message}
//           </div>
//         )}

//         {/* Panier vide */}
//         {items.length === 0 ? (
//           <div className="cart-empty">
//             <p className="cart-empty-icon">🛒</p>
//             <p>Votre panier est vide</p>
//             <button
//               onClick={() => navigate('/catalog')}
//               className="btn-hero"
//             >
//               Voir le catalogue
//             </button>
//           </div>
//         ) : (
//           <div className="cart-grid">

//             {/* Articles */}
//             <div className="cart-items-list">
//               {items.map((item) => (
//                 <div
//                   key={item.id}
//                   className="cart-item"
//                 >
//                   {/* Image */}
//                   <div className="cart-item-image">
//                     {item.product?.imageUrl ? (
//                       <img
//                         src={item.product.imageUrl}
//                         alt={item.product.name}
//                       />
//                     ) : (
//                       <span className="cart-item-placeholder">📦</span>
//                     )}
//                   </div>

//                   {/* Infos */}
//                   <div className="cart-item-info">
//                     <h3 className="cart-item-name">
//                       {item.product?.name}
//                     </h3>
//                     <p className="cart-item-price">
//                       {item.unitPrice} DH / unité
//                     </p>
//                   </div>

//                   {/* Quantité */}
//                   <div className="cart-quantity-controls">
//                     <button
//                       onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
//                       className="qty-btn"
//                     >
//                       -
//                     </button>

//                     <span className="cart-quantity-value">
//                       {item.quantity}
//                     </span>

//                     <button
//                       onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
//                       className="qty-btn"
//                     >
//                       +
//                     </button>
//                   </div>

//                   {/* Sous-total */}
//                   <p className="cart-item-subtotal">
//                     {(item.unitPrice * item.quantity).toFixed(2)} DH
//                   </p>

//                   {/* Supprimer */}
//                   <button
//                     onClick={() => handleRemoveItem(item.id)}
//                     className="btn-remove"
//                   >
//                     🗑️
//                   </button>
//                 </div>
//               ))}
//             </div>

//             {/* Résumé */}
//             <div className="cart-summary">
//               <h2 className="summary-title">
//                 Résumé
//               </h2>

//               <div className="summary-block">
//                 <div className="summary-row">
//                   <span>Articles ({items.length})</span>
//                   <span>{total.toFixed(2)} DH</span>
//                 </div>

//                 <div className="summary-row">
//                   <span>Livraison</span>
//                   <span className="summary-free">Gratuite</span>
//                 </div>

//                 <div className="summary-total">
//                   <span>Total</span>
//                   <span>{total.toFixed(2)} DH</span>
//                 </div>
//               </div>

//               <button
//                 onClick={handleOrder}
//                 disabled={ordering}
//                 className="btn-order"
//               >
//                 {ordering ? 'Traitement...' : 'Valider la commande'}
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CartPage;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCartDetails, updateCartItem, removeCartItem } from '../services/cartService';
import { createOrder } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { user, cartId } = useAuth();
  const { loadCart } = useCart();
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ordering, setOrdering] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const fetchCart = async () => {
    try {
      const data = await getCartDetails(cartId);
      setCart(data);
    } catch (error) {
      console.error('Erreur panier:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cartId) fetchCart();
  }, [cartId]);

  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await updateCartItem(cartItemId, newQuantity);
      await fetchCart();
      await loadCart();
    } catch (error) {
      setMessage('Erreur lors de la modification');
      setMessageType('error');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleRemoveItem = async (cartItemId) => {
    try {
      await removeCartItem(cartItemId);
      await fetchCart();
      await loadCart();
    } catch (error) {
      setMessage('Erreur lors de la suppression');
      setMessageType('error');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleOrder = async () => {
    if (!cart?.items || cart.items.length === 0) {
      setMessage('Votre panier est vide');
      setMessageType('error');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setOrdering(true);

    try {
      await createOrder(cartId);
      await loadCart();
      setMessage('Commande validée avec succès !');
      setMessageType('success');
      setTimeout(() => navigate('/orders'), 2000);
    } catch (error) {
      setMessage('Erreur lors de la commande');
      setMessageType('error');
    } finally {
      setOrdering(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) {
    return (
      <div className="cart-page cart-page-center">
        <p className="detail-status-text">Chargement...</p>
      </div>
    );
  }

  const items = cart?.items || [];

  const getItemPrice = (item) => {
    const price =
      item?.unitPrice ??
      item?.price ??
      item?.product?.price ??
      item?.product?.unitPrice ??
      0;

    return Number(price) || 0;
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => {
      return sum + getItemPrice(item) * Number(item.quantity || 0);
    }, 0);
  };

  const backendTotal = Number(cart?.totalAmount || 0);
  const calculatedTotal = calculateTotal();
  const displayTotal = backendTotal > 0 ? backendTotal : calculatedTotal;

  return (
    <div className="cart-page">
      <div className="cart-container">

        <h1 className="cart-title">
          Mon Panier
        </h1>

        {message && (
          <div className={`alert ${messageType === 'success' ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        {items.length === 0 ? (
          <div className="cart-empty">
            <p className="cart-empty-icon">🛒</p>
            <p>Votre panier est vide</p>
            <button
              onClick={() => navigate('/catalog')}
              className="btn-hero"
            >
              Voir le catalogue
            </button>
          </div>
        ) : (
          <div className="cart-grid">

            <div className="cart-items-list">
              {items.map((item) => {
                const itemPrice = getItemPrice(item);
                const itemQuantity = Number(item.quantity || 0);
                const itemSubtotal = itemPrice * itemQuantity;

                return (
                  <div
                    key={item.id}
                    className="cart-item"
                  >
                    <div className="cart-item-image">
                      {item.product?.imageUrl ? (
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                        />
                      ) : (
                        <span className="cart-item-placeholder">📦</span>
                      )}
                    </div>

                    <div className="cart-item-info">
                      <h3 className="cart-item-name">
                        {item.product?.name || item.productName || 'Produit'}
                      </h3>

                      <p className="cart-item-price">
                        {itemPrice.toFixed(2)} DH / unité
                      </p>
                    </div>

                    <div className="cart-quantity-controls">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="qty-btn"
                      >
                        -
                      </button>

                      <span className="cart-quantity-value">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="qty-btn"
                      >
                        +
                      </button>
                    </div>

                    <p className="cart-item-subtotal">
                      {itemSubtotal.toFixed(2)} DH
                    </p>

                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="btn-remove"
                    >
                      🗑️
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="cart-summary">
              <h2 className="summary-title">
                Résumé
              </h2>

              <div className="summary-block">
                <div className="summary-row">
                  <span>Articles ({items.length})</span>
                  <span>{displayTotal.toFixed(2)} DH</span>
                </div>

                <div className="summary-row">
                  <span>Livraison</span>
                  <span className="summary-free">Gratuite</span>
                </div>

                <div className="summary-total">
                  <span>Total</span>
                  <span>{displayTotal.toFixed(2)} DH</span>
                </div>
              </div>

              <button
                onClick={handleOrder}
                disabled={ordering}
                className="btn-order"
              >
                {ordering ? 'Traitement...' : 'Valider la commande'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;