type Props = {
  open: boolean;
};

export default function SidebarFooter({ open }: Props) {
  return (
    <div className="absolute bottom-4 w-full px-2 text-xs text-center text-gray-500">
      {open ? "v1.0 Sidebar Pro" : "v1"}
    </div>
  );
}