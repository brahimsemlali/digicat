import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmptyState from '../../components/EmptyState';
import LoadingState from '../../components/LoadingState';
import ProductCard from '../../components/ProductCard';
import { getProducts } from '../../lib/products';
import { CATEGORIES, Category, Product } from '../../types';

const CategoryPage = () => {
  const { category } = useParams();

  const decodedCategory = decodeURIComponent(category ?? '') as Category;
  const validCategory = CATEGORIES.includes(decodedCategory);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      if (!validCategory) {
        setLoading(false);
        return;
      }

      try {
        const data = await getProducts(decodedCategory);
        if (active) {
          setProducts(data);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadProducts();

    return () => {
      active = false;
    };
  }, [decodedCategory, validCategory]);

  const filteredProducts = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    if (!normalized) return products;

    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(normalized) ||
        product.reference_code?.toLowerCase().includes(normalized) ||
        product.description?.toLowerCase().includes(normalized)
      );
    });
  }, [products, searchTerm]);

  if (!validCategory) {
    return (
      <EmptyState
        title="Catégorie introuvable"
        description="La catégorie demandée n'existe pas. Revenez à l'accueil pour choisir une catégorie valide."
      />
    );
  }

  return (
    <section>
      <div className="page-head">
        <div>
          <Link className="back-link" to="/">
            ← Retour aux catégories
          </Link>
          <h1>{decodedCategory}</h1>
          <p className="muted">{products.length} produit{products.length > 1 ? 's' : ''}</p>
        </div>
        <input
          className="search-input"
          type="search"
          value={searchTerm}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setSearchTerm(event.target.value)}
          placeholder="Rechercher un produit, une référence..."
          aria-label="Rechercher un produit"
        />
      </div>

      {loading ? <LoadingState /> : null}

      {!loading && filteredProducts.length === 0 ? (
        <EmptyState
          title="Aucun produit disponible"
          description="Aucun produit ne correspond à votre recherche dans cette catégorie."
        />
      ) : null}

      {!loading && filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : null}
    </section>
  );
};

export default CategoryPage;
