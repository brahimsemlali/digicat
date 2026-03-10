import { Link } from 'react-router-dom';
import type { Category } from '../types';

interface CategoryCardProps {
  category: Category;
  count?: number;
}

const CategoryCard = ({ category, count = 0 }: CategoryCardProps) => {
  return (
    <Link to={`/categorie/${encodeURIComponent(category)}`} className="category-card">
      <div>
        <h2>{category}</h2>
        <p>{count} produit{count > 1 ? 's' : ''}</p>
      </div>
      <span aria-hidden>→</span>
    </Link>
  );
};

export default CategoryCard;
