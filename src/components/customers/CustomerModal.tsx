import { useState, useEffect } from "react";
import type { Customer } from "../../types/customer";

interface Props {
  customer: Customer | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: Customer) => void;
}

export default function CustomerModal({
  customer,
  isOpen,
  onClose,
  onSave,
}: Props) {
  const [form, setForm] = useState<Customer | null>(null);

  useEffect(() => {
    setForm(customer);
  }, [customer]);

  if (!isOpen || !form) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      
      <div className="bg-card-bg w-[420px] rounded-xl p-5 space-y-4">

        <h2 className="text-lg font-semibold">
          Editar cliente
        </h2>

        {/* NAME */}
        <input
          className="w-full px-3 py-2 border border-border rounded-md"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        {/* EMAIL */}
        <input
          className="w-full px-3 py-2 border border-border rounded-md"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        {/* STATUS */}
        <select
          className="w-full px-3 py-2 border border-border rounded-md"
          value={form.status}
          onChange={(e) =>
            setForm({
              ...form,
              status: e.target.value as Customer["status"],
            })
          }
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Premium">Premium</option>
        </select>

        {/* ACTIONS */}
        <div className="flex justify-end gap-2 pt-2">

          <button
            onClick={onClose}
            className="px-3 py-1 rounded-md border border-border"
          >
            Cancelar
          </button>

          <button
            onClick={() => form && onSave(form)}
            className="px-3 py-1 rounded-md bg-primary text-white"
          >
            Guardar
          </button>

        </div>

      </div>

    </div>
  );
}