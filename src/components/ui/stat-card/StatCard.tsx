import React from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  description?: string;
}

export default function StatCard({
  title,
  value,
  icon,
  description,
}: StatCardProps) {
  return (
    <div className="bg-surface border-border rounded-xl p-4 flex flex-col gap-2 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">{title}</span>
        {icon && <div className="text-gray-400">{icon}</div>}
      </div>

      <div className="text-2xl font-semibold text-text-primary">
        {value}
      </div>

      {description && (
        <span className="text-xs text-text-secondary">
          {description}
        </span>
      )}
    </div>
  );
}