import { NavLink } from 'react-router-dom';

interface NavigationProps {
  favoritesCount: number;
}

function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <span className="text-lg font-semibold">Каталог товаров</span>
        <div className="flex items-center gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'font-medium text-indigo-600' : 'text-slate-600 hover:text-slate-900'
            }
          >
            Каталог
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive ? 'font-medium text-indigo-600' : 'text-slate-600 hover:text-slate-900'
            }
          >
            Избранное ({favoritesCount})
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navigation;