import { lazy, Suspense } from "react";
import { motion } from "framer-motion";

import StatsCards from "../components/dashboard/StatsCards";
import Activity from "../components/dashboard/Activity";
import Loading from "../components/Loading";

import { useDashboard } from "../hook/useDashboard";
import { container } from "../motion/variants";


// Componentes cargados bajo demanda
const SalesChart = lazy(
  () => import("../components/dashboard/SalesChart")
);

const CategoryChart = lazy(
  () => import("../components/dashboard/CategoryChart")
);

const TopProducts = lazy(
  () => import("../components/dashboard/TopProducts")
);


export default function Dashboard() {

  const { data, isLoading } = useDashboard();

  if (isLoading || !data) {
    return <Loading />;
  }


  const { 
    kpis, 
    sales, 
    activity, 
    categorySales 
  } = data;


  const handleExport = async () => {

    const { exportDashboardExcelWithCharts } = await import(
      "../utils/exportDashboardExcelWithCharts"
    );

    await exportDashboardExcelWithCharts(sales);
  };


  return (
    <motion.div
      id="dashboard-report"
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 p-10"
    >

      {/* HEADER */}
      <div className="flex items-center justify-between gap-4">

        <motion.h1
          className="text-3xl font-bold text-text-primary"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Resumen General
        </motion.h1>


        <button
          onClick={handleExport}
          className="
            px-4 py-2
            bg-blue-500 hover:bg-blue-600
            text-white text-sm
            rounded-md
            transition
          "
        >
          Exportar Excel
        </button>

      </div>



      {/* KPI CARDS */}
      <div className="xl:col-span-2">

        <StatsCards 
          data={kpis} 
        />

      </div>



      {/* GRAFICOS */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">


        <div className="xl:col-span-2 h-[420px]">

          <Suspense fallback={<Loading />}>

            <SalesChart 
              data={sales} 
            />

          </Suspense>

        </div>



        <div className="h-[420px]">

          <Suspense fallback={<Loading />}>

            <CategoryChart 
              data={categorySales} 
            />

          </Suspense>

        </div>


      </div>



      {/* ACTIVIDAD + TOP PRODUCTOS */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-[420px]">


        <div className="xl:col-span-2 h-full overflow-hidden">

          <Activity 
            data={activity} 
          />

        </div>



        <div className="h-full overflow-hidden">

          <Suspense fallback={<Loading />}>

            <TopProducts 
              data={data.topProducts} 
            />

          </Suspense>

        </div>


      </div>


    </motion.div>
  );
}