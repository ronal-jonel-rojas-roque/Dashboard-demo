interface Option {
  label: string;
  value: string;
}

interface FilterSelectProps {
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export default function FilterSelect({
  options,
  value,
  onChange,
  placeholder,
}: FilterSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      className="px-3 py-2 rounded-lg border border-border bg-bg text-text-primary text-sm"
    >
      {placeholder && <option value="">{placeholder}</option>}

      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}