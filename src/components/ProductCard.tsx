import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <h3 className="mb-1 break-words text-base font-semibold">
          <Link to={`/products/${product.id}`} className="hover:text-indigo-600">
            {product.title}
          </Link>
        </h3>
        <p className="mb-2 text-sm text-slate-500">{product.category}</p>
        <p className="text-lg font-semibold text-slate-900">{product.price}</p>
      </div>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className={
          isFavorite
            ? 'mt-4 rounded-md border border-indigo-600 bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700'
            : 'mt-4 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'
        }
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </article>
  );
}

export default ProductCard;