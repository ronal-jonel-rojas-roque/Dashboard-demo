import { motion } from "framer-motion";
import { Users, Download } from "lucide-react";
import { useCustomers } from "../hook/useCustomers";
import CustomerStats from "../components/customers/CustomerStats";
import CustomerSkeleton from "../components/customers/CustomerSkeleton";
import CustomerTable from "../components/customers/CustomerTable";
export default function Customers() {
    const { data, isLoading } = useCustomers();


    if (isLoading || !data) return <CustomerSkeleton />;


    return (
        <motion.div
            className="space-y-8 p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {/* HEADER */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <Users className="w-8 h-8 text-primary" />

                        <h1 className="text-3xl font-bold text-text-primary">
                            Clientes
                        </h1>
                    </div>

                    <p className="text-text-secondary mt-2">
                        Administra todos los clientes registrados.
                    </p>
                </div>

                <button
                    className="
            flex items-center gap-2
            bg-primary
            text-white
            px-4
            py-2
            rounded-lg
            hover:opacity-90
            transition
          "
                >
                    <Download size={18} />

                    Exportar Excel
                </button>
            </div>

            <CustomerStats customers={data} />

            <div>

            </div>

            <div>

            </div>

           <CustomerTable customers={data} />

            <div>

            </div>

        </motion.div>
    );
}