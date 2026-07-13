interface Props {
  page: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  total,
  limit,
  onPageChange,
}: Props) {
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="flex gap-2 items-center justify-end mt-4">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1 border border-border rounded disabled:opacity-50"
      >
        Prev
      </button>

      <span className="text-sm text-text-secondary">
        {page} / {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1 border border-border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}