import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import React from "react";
import type { SortKey } from "../../hook/useCustomerTable";
type HeaderCellProps = {
  label: string;
  icon?: React.ReactNode;
  sortKey?: SortKey;
  activeSortKey?: SortKey;
  sortOrder?: "asc" | "desc";
  onSort?: (key: SortKey) => void;
};

export const HeaderCell = ({
  label,
  icon,
  sortKey,
  activeSortKey,
  sortOrder,
  onSort,
}: HeaderCellProps) => {
  const renderSort = () => {
    if (!sortKey) return null;
    if (activeSortKey !== sortKey) return <ArrowUpDown size={14} />;
    return sortOrder === "asc" ? (
      <ArrowUp size={14} />
    ) : (
      <ArrowDown size={14} />
    );
  };

  return (
    <th
      onClick={() => sortKey && onSort?.(sortKey)}
      className="cursor-pointer px-4 py-3 text-center font-semibold text-text-secondary select-none"
    >
      <div className="flex items-center justify-center gap-2">
        {icon && <span className="text-xs opacity-80">{icon}</span>}
        <span>{label}</span>
        {renderSort()}
      </div>
    </th>
  );
};