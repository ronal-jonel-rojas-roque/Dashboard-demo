import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  page: number;
  totalPages: number;
  setPage: (p: number) => void;
}

export default function CustomerPagination({
  page,
  totalPages,
  setPage,
}: Props) {
  return (
    <div className="flex justify-center items-center gap-4 mt-4">
      <button
        onClick={() => setPage(Math.max(page - 1, 1))}
        className="p-2 rounded bg-card-bg border border-border"
      >
        <ChevronLeft size={16} />
      </button>

      <span className="text-sm text-text-secondary">
        Página {page} de {totalPages}
      </span>

      <button
        onClick={() => setPage(Math.min(page + 1, totalPages))}
        className="p-2 rounded bg-card-bg border border-border"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}