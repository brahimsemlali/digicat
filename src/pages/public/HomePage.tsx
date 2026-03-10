import { useEffect, useMemo, useState } from 'react';
import CategoryCard from '../../components/CategoryCard';
import LoadingState from '../../components/LoadingState';
import { getProductsCountByCategory } from '../../lib/products';
import { CATEGORIES, Category } from '../../types';

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState<Record<Category, number> | null>(null);

  useEffect(() => {
    let active = true;

    const loadCounts = async () => {
      try {
        const data = await getProductsCountByCategory();
        if (active) {
          setCounts(data);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadCounts();

    return () => {
      active = false;
    };
  }, []);

  const totals = useMemo(() => {
    if (!counts) return 0;
    return Object.values(counts).reduce((sum, value) => sum + value, 0);
  }, [counts]);

  return (
    <section>
      <div className="hero">
        <h1>Offres de carrelage</h1>
        <p>Parcourez les stocks disponibles par catégorie commerciale.</p>
        <p className="muted">{totals} produit{totals > 1 ? 's' : ''} au total</p>
      </div>

      {loading ? (
        <LoadingState />
      ) : (
        <div className="category-grid">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category} category={category} count={counts?.[category] ?? 0} />
          ))}
        </div>
      )}
    </section>
  );
};

export default HomePage;
