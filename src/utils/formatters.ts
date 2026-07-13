export function formatValue(
  value: number,
  type: "currency" | "number" | "percent"
): string {
  switch (type) {
    case "currency":
      if (value >= 1_000_000)
        return `$${(value / 1_000_000).toFixed(1)}M`;

      if (value >= 1_000)
        return `$${(value / 1_000).toFixed(1)}K`;

      return `$${value.toFixed(2)}`;

    case "percent":
      return `${value.toFixed(2)}%`;

    default:
      if (value >= 1_000_000)
        return `${(value / 1_000_000).toFixed(1)}M`;

      if (value >= 1_000)
        return `${(value / 1_000).toFixed(1)}K`;

      return value.toString();
  }
}