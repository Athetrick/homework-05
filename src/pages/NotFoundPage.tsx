import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Маршрут не найден</h1>
      <Link to="/" className="text-indigo-600 hover:underline">Вернуться в каталог</Link>
    </div>
  );
}

export default NotFoundPage;