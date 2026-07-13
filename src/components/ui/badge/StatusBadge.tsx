
interface Props {
  value: "active" | "inactive" | string;
}

export default function StatusBadge({ value }: Props) {
  const styles =
    value === "active"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";

  return (
    <span className={`px-2 py-1 rounded-full text-xs ${styles}`}>
      {value}
    </span>
  );
}