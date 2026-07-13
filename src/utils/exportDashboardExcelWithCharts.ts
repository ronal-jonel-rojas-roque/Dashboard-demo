import { saveAs } from "file-saver";
import type { SalesData } from "../types/dashboard";
import { captureChart } from "./chart_capture";

export async function exportDashboardExcelWithCharts(
  sales: SalesData[]
) {
  const ExcelJS = (await import("exceljs")).default;

  const workbook = new ExcelJS.Workbook();

  // 📄 hoja datos
  const sheet = workbook.addWorksheet("Ventas");

  sheet.columns = [
    { header: "Mes", key: "month", width: 10 },
    { header: "Ventas", key: "sales", width: 15 },
    { header: "Ordenes", key: "orders", width: 15 },
    { header: "Clientes", key: "customers", width: 15 },
  ];

  sales.forEach((s) => {
    sheet.addRow({
      month: s.month,
      sales: s.sales,
      orders: s.orders,
      customers: s.customers,
    });
  });

  // 📊 capturar gráfico 
  const chartImage = await captureChart("sales-chart");

  if (chartImage) {
    const imageId = workbook.addImage({
      base64: chartImage,
      extension: "png",
    });

    sheet.addImage(imageId, {
      tl: { col: 5, row: 1 },
      ext: { width: 500, height: 300 },
    });
  }

  // 📥 export
  const buffer = await workbook.xlsx.writeBuffer();

  saveAs(
    new Blob([buffer]),
    `dashboard-report-${new Date().toISOString().split("T")[0]}.xlsx`
  );
}