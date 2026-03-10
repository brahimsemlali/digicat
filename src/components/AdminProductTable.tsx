import { Link } from 'react-router-dom';
import { formatM2 } from '../lib/format';
import type { Product } from '../types';

interface AdminProductTableProps {
  products: Product[];
  onDelete: (id: string) => Promise<void>;
  onToggleSold: (id: string, isSold: boolean) => Promise<void>;
}

const AdminProductTable = ({ products, onDelete, onToggleSold }: AdminProductTableProps) => {
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Confirmer la suppression de ce produit ?');
    if (!confirmed) return;

    await onDelete(id);
  };

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Produit</th>
            <th>Catégorie</th>
            <th>Quantité disponible</th>
            <th>Taille</th>
            <th>Statut</th>
            <th>Référence</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{formatM2(product.quantity_m2)}</td>
              <td>{product.size || 'Non précisée'}</td>
              <td>{product.is_sold ? 'Vendu' : 'Disponible'}</td>
              <td>{product.reference_code ?? '—'}</td>
              <td>
                <div className="actions-cell">
                  <Link className="button ghost" to={`/admin/produits/${product.id}/modifier`}>
                    Modifier
                  </Link>
                  <button
                    className="button secondary"
                    type="button"
                    onClick={() => void onToggleSold(product.id, !product.is_sold)}
                  >
                    {product.is_sold ? 'Remettre en stock' : 'Marquer vendu'}
                  </button>
                  <button className="button danger" type="button" onClick={() => void handleDelete(product.id)}>
                    Supprimer
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminProductTable;
