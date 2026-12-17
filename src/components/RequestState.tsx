interface RequestStateProps {
  loading: boolean;
  error: boolean;
}

function RequestState({ loading, error }: RequestStateProps) {
  if (loading) {
    return <p className="rounded-md bg-slate-100 p-4 text-slate-700">Загрузка товаров…</p>;
  }
  if (error) {
    return <p className="rounded-md bg-red-50 p-4 text-red-700">Не удалось загрузить товары</p>;
  }
  return null;
}

export default RequestState;