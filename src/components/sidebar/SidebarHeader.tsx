import { Menu } from "lucide-react";

type Props = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

export default function SidebarHeader({ open, setOpen }: Props) {

  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
      
      {/* BRAND */}
      <span className="font-bold text-gray-800 dark:text-white">
        {open ? "HAKU" : "HK"}
      </span>

      {/* ACTIONS */}
      <div className="flex items-center gap-2">

        {/* HAMBURGER */}
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded hover:bg-gray-100 text-sidebar-title"
        >
          <Menu size={18} />
        </button>


      </div>
    </div>
  );
}