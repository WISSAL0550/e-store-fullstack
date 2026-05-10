import { useState, useEffect } from 'react';
import { getOrdersByUser, getOrderItems } from '../services/orderService';
import { useAuth } from '../context/AuthContext';

const OrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [orderItems, setOrderItems] = useState({});
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrdersByUser(user.id);
        setOrders(data);
      } catch (error) {
        console.error('Erreur commandes:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  const handleExpandOrder = async (orderId) => {
    if (expandedOrder === orderId) {
      setExpandedOrder(null);
      return;
    }

    setExpandedOrder(orderId);

    if (!orderItems[orderId]) {
      try {
        const items = await getOrderItems(orderId);
        setOrderItems({ ...orderItems, [orderId]: items });
      } catch (error) {
        console.error('Erreur items commande:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'TRAITEE': return 'status-badge status-done';
      case 'ANNULEE': return 'status-badge status-cancelled';
      default: return 'status-badge status-pending';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'TRAITEE': return 'Traitée';
      case 'ANNULEE': return 'Annulée';
      default: return 'En attente';
    }
  };

  if (loading) {
    return (
      <div className="orders-page orders-page-center">
        <p className="detail-status-text">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-container">

        <h1 className="orders-title">
          Mes Commandes
        </h1>

        {orders.length === 0 ? (
          <div className="orders-empty">
            <p className="orders-empty-icon">📋</p>
            <p>Vous n'avez pas encore de commandes</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div
                key={order.id}
                className="order-card"
              >
                {/* En-tête commande */}
                <div
                  className="order-header"
                  onClick={() => handleExpandOrder(order.id)}
                >
                  <div className="order-left">
                    <div>
                      <p className="order-id">
                        Commande #{order.id}
                      </p>
                      <p className="order-date">
                        {new Date(order.orderDate).toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
                    </div>

                    <span className={getStatusColor(order.status)}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>

                  <div className="order-right">
                    <p className="order-total">
                      {order.totalAmount?.toFixed(2)} DH
                    </p>
                    <span className="order-arrow">
                      {expandedOrder === order.id ? '▲' : '▼'}
                    </span>
                  </div>
                </div>

                {/* Détail commande */}
                {expandedOrder === order.id && (
                  <div className="order-items">
                    {!orderItems[order.id] ? (
                      <p className="order-items-state">
                        Chargement...
                      </p>
                    ) : orderItems[order.id].length === 0 ? (
                      <p className="order-items-state">
                        Aucun article
                      </p>
                    ) : (
                      <div className="order-items-list">
                        {orderItems[order.id].map((item) => (
                          <div
                            key={item.id}
                            className="order-item-row"
                          >
                            <div>
                              <p className="order-item-name">
                                {item.product?.name}
                              </p>
                              <p className="order-item-detail">
                                {item.unitPrice} DH × {item.quantity}
                              </p>
                            </div>
                            <p className="order-item-price">
                              {(item.unitPrice * item.quantity).toFixed(2)} DH
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;