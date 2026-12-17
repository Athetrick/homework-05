import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import type { Product, ProductsResponse } from './types';
import Navigation from './components/Navigation';
import CatalogPage from './pages/CatalogPage';
import FavoritesPage from './pages/FavoritesPage';
import ProductPage from './pages/ProductPage';
import NotFoundPage from './pages/NotFoundPage';

const API_URL = 'https://dummyjson.com/products?limit=30';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);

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

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation favoritesCount={favorites.length} />
      <main className="mx-auto w-full max-w-6xl px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                loading={loading}
                error={error}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                loading={loading}
                error={error}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={<ProductPage products={products} loading={loading} error={error} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;