import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      
      {/* Image */}
      <div className="product-card-image">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
          />
        ) : (
          <span className="product-card-placeholder">📦</span>
        )}
      </div>

      {/* Infos */}
      <div className="product-card-body">
        <p className="product-card-category">
          {product.category?.name || 'Catégorie'}
        </p>

        <h3 className="product-card-name">
          {product.name}
        </h3>

        <p className="product-card-price">
          {product.price} DH
        </p>

        <Link
          to={`/catalog/${product.id}`}
          className="product-card-btn"
        >
          Voir le produit
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;