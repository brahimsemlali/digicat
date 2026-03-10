import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import LoadingState from '../../components/LoadingState';
import { createProduct, getProducts, updateProduct, uploadProductImage } from '../../lib/products';
import { CATEGORIES, Category, ProductInput } from '../../types';

const defaultForm: ProductInput = {
  name: '',
  category: 'Offre de stock',
  quantity_m2: 0,
  size: '',
  is_sold: false,
  description: '',
  reference_code: '',
  image_url: null
};

const AdminProductFormPage = () => {
  const { id } = useParams();
  const editing = Boolean(id);

  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formState, setFormState] = useState<ProductInput>(defaultForm);
  const navigate = useNavigate();

  useEffect(() => {
    if (!editing || !id) {
      return;
    }

    let active = true;

    const loadProduct = async () => {
      try {
        const products = await getProducts();
        const product = products.find((item) => item.id === id);

        if (!product) {
          throw new Error('Produit introuvable');
        }

        if (active) {
          setFormState({
            name: product.name,
            category: product.category,
            quantity_m2: product.quantity_m2,
            size: product.size ?? '',
            is_sold: product.is_sold ?? false,
            description: product.description,
            reference_code: product.reference_code,
            image_url: product.image_url
          });
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Erreur lors du chargement du produit';
        toast.error(message);
        navigate('/admin/produits');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadProduct();

    return () => {
      active = false;
    };
  }, [editing, id, navigate]);

  const formTitle = useMemo(() => {
    return editing ? 'Modifier le produit' : 'Ajouter un produit';
  }, [editing]);

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      const imageUrl = await uploadProductImage(file);
      setFormState((previous) => ({ ...previous, image_url: imageUrl }));
      toast.success('Image envoyée avec succès');
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erreur lors de l'envoi de l'image";
      toast.error(message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formState.quantity_m2 < 0) {
      toast.error('La quantité doit être supérieure ou égale à 0');
      return;
    }

    setSaving(true);

    try {
      if (editing && id) {
        await updateProduct(id, formState);
        toast.success('Produit mis à jour');
      } else {
        await createProduct(formState);
        toast.success('Produit créé');
      }

      navigate('/admin/produits');
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erreur lors de l'enregistrement";
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingState label="Chargement du produit..." />;
  }

  return (
    <section>
      <div className="page-head compact">
        <div>
          <Link className="back-link" to="/admin/produits">
            ← Retour à la liste
          </Link>
          <h1>{formTitle}</h1>
        </div>
      </div>

      <form className="card form" onSubmit={handleSubmit}>
        <label htmlFor="name">Nom du produit</label>
        <input
          id="name"
          value={formState.name}
          onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
          placeholder="Ex: Carrelage Marbre Blanc"
          required
        />

        <label htmlFor="category">Catégorie</label>
        <select
          id="category"
          value={formState.category}
          onChange={(event) =>
            setFormState((prev) => ({ ...prev, category: event.target.value as Category }))
          }
          required
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <label htmlFor="quantity">Quantité disponible (m²)</label>
        <input
          id="quantity"
          type="number"
          min={0}
          step="0.01"
          value={formState.quantity_m2}
          onChange={(event) =>
            setFormState((prev) => ({ ...prev, quantity_m2: Number(event.target.value) }))
          }
          required
        />

        <label htmlFor="size">Format / Taille du carrelage</label>
        <input
          id="size"
          value={formState.size}
          onChange={(event) => setFormState((prev) => ({ ...prev, size: event.target.value }))}
          placeholder="Ex: 60x60 cm"
          required
        />

        <label htmlFor="reference">Référence (optionnel)</label>
        <input
          id="reference"
          value={formState.reference_code ?? ''}
          onChange={(event) =>
            setFormState((prev) => ({ ...prev, reference_code: event.target.value || null }))
          }
          placeholder="Ex: CR-45A"
        />

        <label htmlFor="description">Description (optionnel)</label>
        <textarea
          id="description"
          rows={4}
          value={formState.description ?? ''}
          onChange={(event) =>
            setFormState((prev) => ({ ...prev, description: event.target.value || null }))
          }
          placeholder="Courte description du produit"
        />

        <label htmlFor="image">Image du produit</label>
        <input id="image" type="file" accept="image/*" onChange={handleImageUpload} />
        {uploading ? <p className="muted">Envoi de l'image...</p> : null}

        <label className="checkbox-field" htmlFor="is-sold">
          <input
            id="is-sold"
            type="checkbox"
            checked={formState.is_sold}
            onChange={(event) => setFormState((prev) => ({ ...prev, is_sold: event.target.checked }))}
          />
          Marquer ce produit comme vendu
        </label>

        {formState.image_url ? (
          <img className="image-preview" src={formState.image_url} alt="Aperçu du produit" />
        ) : (
          <p className="muted">Aucune image sélectionnée</p>
        )}

        <div className="form-actions">
          <Link className="button secondary" to="/admin/produits">
            Annuler
          </Link>
          <button className="button" type="submit" disabled={saving || uploading}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default AdminProductFormPage;
