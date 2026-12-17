import { useState } from 'react';
import type { Product } from '../types';
import SearchForm from '../components/SearchForm';
import ProductList from '../components/ProductList';
import RequestState from '../components/RequestState';

interface CatalogPageProps {
  products: Product[];
  loading: boolean;
  error: boolean;
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

function CatalogPage({ products, loading, error, favorites, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value);
    setHasSearched(true);
  };

  const normalizedQuery = query.toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter((p) => p.title.toLowerCase().includes(normalizedQuery))
    : products;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Каталог товаров</h1>
      <SearchForm onSearch={handleSearch} />
      {loading || error ? (
        <RequestState loading={loading} error={error} />
      ) : hasSearched && filteredProducts.length === 0 ? (
        <p className="rounded-md bg-slate-100 p-4 text-slate-700">Ничего не найдено</p>
      ) : (
        <ProductList products={filteredProducts} favorites={favorites} onToggleFavorite={onToggleFavorite} />
      )}
    </div>
  );
}

export default CatalogPage;