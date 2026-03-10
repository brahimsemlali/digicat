import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import AdminProductTable from '../../components/AdminProductTable';
import EmptyState from '../../components/EmptyState';
import LoadingState from '../../components/LoadingState';
import { deleteProduct, getProducts, updateProductSoldStatus } from '../../lib/products';
import { CATEGORIES, Category, Product } from '../../types';

const AdminProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<'all' | Category>('all');

  const loadProducts = async () => {
    setLoading(true);

    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erreur lors du chargement des produits';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(id);
      toast.success('Produit supprimé');
      await loadProducts();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erreur lors de la suppression';
      toast.error(message);
    }
  };

  const handleToggleSold = async (id: string, isSold: boolean) => {
    try {
      await updateProductSoldStatus(id, isSold);
      toast.success(isSold ? 'Produit marqué comme vendu' : 'Produit remis en stock');
      await loadProducts();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erreur lors de la mise à jour du statut';
      toast.error(message);
    }
  };

  const filteredProducts = useMemo(() => {
    if (filterCategory === 'all') {
      return products;
    }

    return products.filter((product) => product.category === filterCategory);
  }, [products, filterCategory]);

  return (
    <section>
      <div className="page-head compact">
        <div>
          <h1>Produits</h1>
          <p className="muted">Créez, modifiez et supprimez vos offres.</p>
        </div>

        <div className="inline-controls">
          <select
            value={filterCategory}
            onChange={(event) => setFilterCategory(event.target.value as 'all' | Category)}
            aria-label="Filtrer par catégorie"
          >
            <option value="all">Toutes les catégories</option>
            {CATEGORIES.map((category) => (
              <option value={category} key={category}>
                {category}
              </option>
            ))}
          </select>

          <Link className="button" to="/admin/produits/nouveau">
            Ajouter un produit
          </Link>
        </div>
      </div>

      {loading ? <LoadingState /> : null}

      {!loading && filteredProducts.length === 0 ? (
        <EmptyState
          title="Aucun produit"
          description="Aucun produit pour le filtre sélectionné. Ajoutez un produit pour commencer."
        />
      ) : null}

      {!loading && filteredProducts.length > 0 ? (
        <AdminProductTable
          products={filteredProducts}
          onDelete={handleDelete}
          onToggleSold={handleToggleSold}
        />
      ) : null}
    </section>
  );
};

export default AdminProductsPage;
