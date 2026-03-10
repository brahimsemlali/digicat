import { supabase } from './supabase';
import type { Category, Product, ProductInput } from '../types';

const TABLE_NAME = 'products';

export const getProducts = async (category?: Category): Promise<Product[]> => {
  let query = supabase.from(TABLE_NAME).select('*').order('updated_at', { ascending: false });

  if (category) {
    query = query.eq('category', category);
  }

  const { data, error } = await query;

  if (error) {
    throw error;
  }

  return (data ?? []) as Product[];
};

export const getProductsCountByCategory = async (): Promise<Record<Category, number>> => {
  const initial = {
    'Offre de stock': 0,
    Liquidation: 0,
    Promotion: 0,
    Outlet: 0
  } as Record<Category, number>;

  const { data, error } = await supabase.from(TABLE_NAME).select('category');

  if (error) {
    throw error;
  }

  for (const row of data ?? []) {
    const key = row.category as Category;
    initial[key] += 1;
  }

  return initial;
};

export const createProduct = async (payload: ProductInput): Promise<void> => {
  const { error } = await supabase.from(TABLE_NAME).insert(payload);

  if (error) {
    throw error;
  }
};

export const updateProduct = async (id: string, payload: ProductInput): Promise<void> => {
  const { error } = await supabase
    .from(TABLE_NAME)
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    throw error;
  }
};

export const updateProductSoldStatus = async (id: string, isSold: boolean): Promise<void> => {
  const { error } = await supabase
    .from(TABLE_NAME)
    .update({ is_sold: isSold, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    throw error;
  }
};

export const deleteProduct = async (id: string): Promise<void> => {
  const { error } = await supabase.from(TABLE_NAME).delete().eq('id', id);

  if (error) {
    throw error;
  }
};

export const uploadProductImage = async (file: File): Promise<string> => {
  const extension = file.name.split('.').pop() ?? 'jpg';
  const fileName = `${crypto.randomUUID()}.${extension}`;
  const filePath = `products/${fileName}`;

  const { error } = await supabase.storage.from('product-images').upload(filePath, file, {
    upsert: false,
    contentType: file.type
  });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
  return data.publicUrl;
};
