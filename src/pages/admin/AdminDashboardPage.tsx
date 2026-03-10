import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingState from '../../components/LoadingState';
import { getProducts } from '../../lib/products';
import { CATEGORIES, Product } from '../../types';

const AdminDashboardPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const data = await getProducts();
        if (active) {
          setProducts(data);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      active = false;
    };
  }, []);

  const totalQuantity = useMemo(
    () => products.reduce((sum, product) => sum + product.quantity_m2, 0),
    [products]
  );

  const categoryStats = useMemo(() => {
    return CATEGORIES.map((category) => {
      const count = products.filter((product) => product.category === category).length;
      return { category, count };
    });
  }, [products]);

  return (
    <section>
      <div className="page-head compact">
        <div>
          <h1>Tableau de bord</h1>
          <p className="muted">Vue rapide des produits en stock.</p>
        </div>
        <Link className="button" to="/admin/produits">
          Gérer les produits
        </Link>
      </div>

      {loading ? <LoadingState /> : null}

      {!loading ? (
        <div className="stats-grid">
          <div className="stat-card">
            <p>Total produits</p>
            <strong>{products.length}</strong>
          </div>
          <div className="stat-card">
            <p>Total en m²</p>
            <strong>{new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }).format(totalQuantity)} m²</strong>
          </div>
          {categoryStats.map(({ category, count }) => (
            <div className="stat-card" key={category}>
              <p>{category}</p>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
};

export default AdminDashboardPage;
