type Props = {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  open: boolean;
  onClick: () => void;
};

export default function SidebarItem({
  icon,
  label,
  active,
  open,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-3 w-full px-3 py-2 my-1 rounded-md
        transition-all duration-200
        hover:bg-gray-100 dark:hover:bg-gray-800
        ${
          active
            ? "bg-gray-200 dark:bg-gray-800 text-blue-500 font-medium"
            : "text-gray-600 dark:text-gray-300"
        }
      `}
    >
      <span className={`${active ? "text-blue-500" : ""}`}>
        {icon}
      </span>

      {open && (
        <span className="text-sm font-medium truncate">
          {label}
        </span>
      )}
    </button>
  );
}