import { formatValue } from "../../../utils/formatters";

interface Props {
  title: string;
  total: number;
  trend: number;
  period?: string;
}

export default function ChartHeader({
  title,
  total,
}: Props) {

  return (
    <div className="flex items-start justify-between mb-6">

      <div>

        <h2 className="text-lg font-semibold text-text-primary">
          {title}
        </h2>

        <p className="text-3xl font-bold text-text-primary mt-2">
          {formatValue(total, "currency")}
        </p>
      </div>

      <button
        className="
        flex
        items-center
        gap-2
        rounded-lg
        border
        border-border
        px-3
        py-2
        text-sm
        text-text-secondary
        hover:bg-primary/5
        transition
        "
      >


      </button>

    </div>
  );
}