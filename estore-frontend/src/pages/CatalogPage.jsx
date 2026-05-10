import { useState, useEffect } from 'react';
import { getProducts, getCategories } from '../services/productService';
import ProductCard from '../components/ProductCard';

const CatalogPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Erreur catégories:', error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getProducts(keyword, selectedCategory);
        setProducts(data);
      } catch (error) {
        console.error('Erreur produits:', error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timer);
  }, [keyword, selectedCategory]);

  return (
    <div className="catalog-page">

      <div className="catalog-header">
        <h1 className="catalog-title">
          Catalogue
        </h1>

        {/* Recherche et filtres */}
        <div className="catalog-filters">
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="filter-input"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            <option value="">Toutes les catégories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="catalog-header">
        {/* Produits */}
        {loading ? (
          <div className="loading">
            Chargement...
          </div>
        ) : products.length === 0 ? (
          <div className="empty">
            Aucun produit trouvé
          </div>
        ) : (
          <>
            <p className="results-count">
              {products.length} produit(s) trouvé(s)
            </p>

            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>

    </div>
  );
};

export default CatalogPage;