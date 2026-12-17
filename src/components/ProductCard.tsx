import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <h3 className="mb-1 break-words text-base font-semibold">{product.title}</h3>
        <p className="mb-2 text-sm text-slate-500">{product.category}</p>
        <p className="text-lg font-semibold text-slate-900">{product.price}</p>
      </div>
    </article>
  );
}

export default ProductCard;