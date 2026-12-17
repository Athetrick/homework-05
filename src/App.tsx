import { useEffect, useState } from 'react';
import type { Product, ProductsResponse } from './types';
import SearchForm from './components/SearchForm';
import RequestState from './components/RequestState';
import ProductList from './components/ProductList';

const API_URL = 'https://dummyjson.com/products?limit=30';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data: ProductsResponse = await response.json();
        setProducts(data.products);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const handleSearch = (value: string) => {
    setQuery(value);
    setHasSearched(true);
  };

  const normalizedQuery = query.toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter((p) => p.title.toLowerCase().includes(normalizedQuery))
    : products;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto w-full max-w-6xl px-4 py-6">
        <h1 className="mb-4 text-2xl font-bold">Каталог товаров</h1>
        <SearchForm onSearch={handleSearch} />
        {loading || error ? (
          <RequestState loading={loading} error={error} />
        ) : hasSearched && filteredProducts.length === 0 ? (
          <p className="rounded-md bg-slate-100 p-4 text-slate-700">Ничего не найдено</p>
        ) : (
          <ProductList products={filteredProducts} />
        )}
      </main>
    </div>
  );
}

export default App;