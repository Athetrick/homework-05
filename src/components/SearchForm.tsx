import { useState, type FormEvent } from 'react';

interface SearchFormProps {
  onSearch: (query: string) => void;
}

function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = value.trim();

    if (query.length === 0) {
      setFormError('Введите название товара');
      return;
    }
    if (query.length < 2) {
      setFormError('Введите минимум 2 символа');
      return;
    }

    setFormError('');
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="flex-1">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Введите название товара"
          className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
        />
        {formError && <p className="mt-1 text-sm text-red-600">{formError}</p>}
      </div>
      <button type="submit" className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
        Найти
      </button>
    </form>
  );
}

export default SearchForm;