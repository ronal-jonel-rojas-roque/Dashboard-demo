import { useEffect, useState } from "react";

export type Range = "3m" | "6m" | "12m" | "all";

export function useDashboardFilters() {
  const [range, setRange] = useState<Range>(() => {
    return (localStorage.getItem("sales_range") as Range) || "all";
  });

  const [month, setMonth] = useState<string>(() => {
    return localStorage.getItem("sales_month") || "all";
  });

  useEffect(() => {
    localStorage.setItem("sales_range", range);
  }, [range]);

  useEffect(() => {
    localStorage.setItem("sales_month", month);
  }, [month]);

  return {
    range,
    setRange,
    month,
    setMonth,
  };
}