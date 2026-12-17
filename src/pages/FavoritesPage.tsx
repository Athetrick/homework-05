import type { Product } from '../types';
import ProductList from '../components/ProductList';
import RequestState from '../components/RequestState';

interface FavoritesPageProps {
  products: Product[];
  loading: boolean;
  error: boolean;
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

function FavoritesPage({ products, loading, error, favorites, onToggleFavorite }: FavoritesPageProps) {
  if (loading || error) {
    return <RequestState loading={loading} error={error} />;
  }
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Избранное</h1>
      {favoriteProducts.length === 0 ? (
        <p className="rounded-md bg-slate-100 p-4 text-slate-700">В избранном пока ничего нет</p>
      ) : (
        <ProductList products={favoriteProducts} favorites={favorites} onToggleFavorite={onToggleFavorite} />
      )}
    </div>
  );
}

export default FavoritesPage;