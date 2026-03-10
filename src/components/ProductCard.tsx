import { formatM2 } from '../lib/format';
import { buildWhatsAppProductLink } from '../lib/whatsapp';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const whatsappLink = buildWhatsAppProductLink(product);

  return (
    <article className={`product-card ${product.is_sold ? 'is-sold' : ''}`}>
      <div className="product-image-wrap">
        {product.is_sold ? <span className="sold-overlay">Vendu</span> : null}
        {product.image_url ? (
          <img src={product.image_url} alt={`Image du produit ${product.name}`} className="product-image" />
        ) : (
          <div className="product-image-placeholder">Aucune image</div>
        )}
      </div>
      <div className="product-content">
        <div className="badge-row">
          <p className="badge">{product.category}</p>
        </div>
        <h3>{product.name}</h3>
        <p className="metric">Quantité disponible: {formatM2(product.quantity_m2)}</p>
        <p>Taille: {product.size || 'Non précisée'}</p>
        {product.reference_code ? <p>Référence: {product.reference_code}</p> : null}
        {product.description ? <p className="description">{product.description}</p> : null}
        {!product.is_sold ? (
          <a
            className="whatsapp-button"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Demander ce produit sur WhatsApp: ${product.name}`}
          >
            <span className="whatsapp-icon" aria-hidden>
              WA
            </span>
            Demander ce produit
          </a>
        ) : null}
      </div>
    </article>
  );
};

export default ProductCard;
