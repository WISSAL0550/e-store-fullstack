import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data.slice(0, 8));
      } catch (error) {
        console.error('Erreur chargement produits:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className='main'>

      {/* Hero Section */}
      <section className="hero">
        <h1>
          Bienvenue sur <span>E-Store</span>
        </h1>

        <p>
          Découvrez notre catalogue de produits de qualité au meilleur prix
        </p>

        <Link to="/catalog" className="btn-hero">
          Voir le catalogue →
        </Link>
      </section>

      {/* Produits populaires */}
      <section className="section">
        <h2 className="section-title">
          Produits populaires
        </h2>

        {loading ? (
          <div className="loading">
            Chargement...
          </div>
        ) : products.length === 0 ? (
          <div className="empty">
            Aucun produit disponible
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="section-center">
          <Link
            to="/catalog"
            className="btn-outline"
          >
            Voir tous les produits
          </Link>
        </div>
      </section>

    </div>
  );
};

export default HomePage;