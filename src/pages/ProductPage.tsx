import { Link, useParams } from 'react-router-dom';
import type { Product } from '../types';
import RequestState from '../components/RequestState';

interface ProductPageProps {
  products: Product[];
  loading: boolean;
  error: boolean;
}

function ProductPage({ products, loading, error }: ProductPageProps) {
  const { id } = useParams();

  if (loading || error) {
    return <RequestState loading={loading} error={error} />;
  }

  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <div>
        <p className="mb-3 text-slate-700">Товар не найден</p>
        <Link to="/" className="text-indigo-600 hover:underline">Вернуться в каталог</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-2 break-words text-2xl font-bold">{product.title}</h1>
      <p className="mb-1 text-slate-500">{product.category}</p>
      <p className="text-xl font-semibold">{product.price}</p>
    </div>
  );
}

export default ProductPage;