interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "Sin resultados",
  description = "No se encontraron datos",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <p className="text-text-primary font-medium">{title}</p>
      <p className="text-text-secondary text-sm mt-1">
        {description}
      </p>
    </div>
  );
}