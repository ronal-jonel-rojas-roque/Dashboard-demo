import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import AppLayout from "./layout/AppLayout";
import NotFound from "./components/notfound/NotFound";
import Loading from "./components/Loading";


// Lazy loading de páginas
const Dashboard = lazy(
  () => import("./pages/Dashboard")
);

const Customers = lazy(
  () => import("./pages/Customers")
);

const Catalog = lazy(
  () => import("./pages/products/catalog/Catalog")
);

const Inventory = lazy(
  () => import("./pages/products/inventory/Inventory")
);


export default function App() {

  return (
    <Suspense fallback={<Loading />}>

      <Routes>

        <Route element={<AppLayout />}>

          <Route 
            path="/" 
            element={<Dashboard />} 
          />

          <Route 
            path="/customers" 
            element={<Customers />} 
          />

          <Route 
            path="/products/catalog" 
            element={<Catalog />} 
          />

          <Route 
            path="/products/inventory" 
            element={<Inventory />} 
          />


          {/* Futuras rutas ERP */}

          <Route 
            path="/marketing/coupons" 
            element={<Customers />} 
          />

          <Route 
            path="/marketing/campaigns" 
            element={<Customers />} 
          />

          <Route 
            path="/supply/suppliers" 
            element={<Customers />} 
          />

          <Route 
            path="/supply/purchases" 
            element={<Customers />} 
          />

          <Route 
            path="/reviews" 
            element={<Customers />} 
          />

          <Route 
            path="/users" 
            element={<Customers />} 
          />

          <Route 
            path="/roles" 
            element={<Customers />} 
          />

          <Route 
            path="/reports" 
            element={<Customers />} 
          />


          <Route 
            path="*" 
            element={<NotFound />} 
          />

        </Route>

      </Routes>

    </Suspense>
  );
}