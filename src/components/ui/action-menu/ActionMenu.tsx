import { MoreHorizontal } from "lucide-react";
import { useState } from "react";

interface ActionMenuProps {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function ActionMenu({
  onView,
  onEdit,
  onDelete,
}: ActionMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-lg hover:bg-surface text-text-secondary"
      >
        <MoreHorizontal size={18} />
      </button>

      {/* MENU */}
      {open && (
        <div className="absolute right-0 mt-2 w-32 bg-bg border border-border rounded-lg shadow-lg z-50">
          {onView && (
            <button
              onClick={onView}
              className="w-full text-left px-3 py-2 text-sm hover:bg-surface"
            >
              Ver
            </button>
          )}

          {onEdit && (
            <button
              onClick={onEdit}
              className="w-full text-left px-3 py-2 text-sm hover:bg-surface"
            >
              Editar
            </button>
          )}

          {onDelete && (
            <button
              onClick={onDelete}
              className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-surface"
            >
              Eliminar
            </button>
          )}
        </div>
      )}
    </div>
  );
}