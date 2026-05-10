import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { addToCart } from '../services/cartService';
import { getProductReviews, addReview } from '../services/reviewService';
import { getInventoryByProductId } from '../services/inventoryService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, cartId } = useAuth();
  const { loadCart } = useCart();

  const [product, setProduct] = useState(null);
  const [stock, setStock] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const [reviewForm, setReviewForm] = useState({
    note: 5,
    commentaire: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productData = await getProductById(id);
        setProduct(productData);

        const inventoryData = await getInventoryByProductId(id);
        setStock(inventoryData?.quantity || 0);

        const reviewsData = await getProductReviews(id);
        setReviews(reviewsData);
      } catch (error) {
        console.error('Erreur chargement produit :', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!cartId) {
      setMessage('Panier introuvable. Reconnectez-vous ou rechargez la page.');
      setMessageType('error');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setAddingToCart(true);

    try {
      await addToCart(cartId, product.id, quantity);
      await loadCart();
      setMessage('Produit ajouté au panier !');
      setMessageType('success');
    } catch (error) {
      console.error("Erreur ajout panier :", error);
      setMessage("Erreur lors de l'ajout au panier");
      setMessageType('error');
    } finally {
      setAddingToCart(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();

    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await addReview({
        productId: product.id,
        userId: user.id,
        authorName: `${user.firstName} ${user.lastName}`,
        rating: reviewForm.note,
        comment: reviewForm.commentaire
      });

      const updatedReviews = await getProductReviews(id);
      setReviews(updatedReviews);
      setReviewForm({ note: 5, commentaire: '' });
      setMessage('Avis ajouté avec succès !');
      setMessageType('success');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error("Erreur ajout avis :", error);
      setMessage("Erreur lors de l'ajout de l'avis");
      setMessageType('error');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) {
    return (
      <div className="detail-page detail-page-center">
        <p className="detail-status-text">Chargement...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="detail-page detail-page-center">
        <p className="detail-status-text">Produit introuvable</p>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-container">
        {message && (
          <div className={`alert ${messageType === 'success' ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <div className="detail-grid">
          <div className="detail-image">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
              />
            ) : (
              <span className="detail-image-placeholder">📦</span>
            )}
          </div>

          <div className="detail-info">
            <p className="detail-category">
              {product.category?.name}
            </p>

            <h1 className="detail-name">
              {product.name}
            </h1>

            <p className="detail-desc">
              {product.description}
            </p>

            <p className="detail-price">
              {product.price} DH
            </p>

            <p className={stock > 0 ? 'detail-stock-ok' : 'detail-stock-empty'}>
              {stock > 0 ? `✅ En stock (${stock} disponibles)` : '❌ Rupture de stock'}
            </p>

            {stock > 0 && (
              <div className="quantity-selector">
                <span>Quantité :</span>

                <div className="qty-controls">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="qty-btn"
                  >
                    -
                  </button>

                  <span className="qty-value">{quantity}</span>

                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={handleAddToCart}
              disabled={stock === 0 || addingToCart}
              className="btn-add-cart"
            >
              {addingToCart ? 'Ajout...' : stock === 0 ? 'Rupture de stock' : 'Ajouter au panier'}
            </button>
          </div>
        </div>

        <div className="reviews-section">
          <h2 className="reviews-title">
            Avis clients ({reviews.length})
          </h2>

          {reviews.length === 0 ? (
            <p className="empty-review-text">
              Aucun avis pour ce produit
            </p>
          ) : (
            <div className="reviews-list">
              {reviews.map((review, index) => (
                <div key={review.id || index} className="review-card">
                  <div className="review-header">
                    <span className="review-author">
                      {review.authorName}
                    </span>

                    <span className="review-stars">
                      {'⭐'.repeat(review.rating || review.note || 0)}
                    </span>
                  </div>

                  <p className="review-comment">
                    {review.comment || review.commentaire}
                  </p>
                </div>
              ))}
            </div>
          )}

          {user && (
            <div className="review-form">
              <h3 className="review-form-title">
                Laisser un avis
              </h3>

              <form onSubmit={handleAddReview} className="review-form-fields">
                <div>
                  <label className="form-label">
                    Note
                  </label>

                  <select
                    value={reviewForm.note}
                    onChange={(e) =>
                      setReviewForm({
                        ...reviewForm,
                        note: parseInt(e.target.value)
                      })
                    }
                    className="form-select"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {'⭐'.repeat(n)} ({n}/5)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">
                    Commentaire
                  </label>

                  <textarea
                    value={reviewForm.commentaire}
                    onChange={(e) =>
                      setReviewForm({
                        ...reviewForm,
                        commentaire: e.target.value
                      })
                    }
                    placeholder="Votre avis sur ce produit..."
                    rows={3}
                    className="form-textarea"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-review"
                >
                  Publier l'avis
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;