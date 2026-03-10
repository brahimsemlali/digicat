import type { Product } from '../types';

const WHATSAPP_BASE_URL = 'https://wa.me/212667581456';

export const buildWhatsAppProductMessage = (product: Partial<Pick<Product, 'name' | 'category'>>): string => {
  const productName = product.name?.trim() || 'produit non précisé';
  const category = product.category?.trim() || 'catégorie non précisée';

  return `Bonjour, je suis intéressé par le produit ${productName} dans la catégorie ${category}. Pouvez-vous me donner plus d’informations ?`;
};

export const buildWhatsAppProductLink = (product: Partial<Pick<Product, 'name' | 'category'>>): string => {
  const message = buildWhatsAppProductMessage(product);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
};
