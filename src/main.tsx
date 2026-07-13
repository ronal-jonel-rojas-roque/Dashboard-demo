import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from './App.tsx'
import { ThemeProvider } from './context/ThemeProvider.tsx'
import { HashRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast';


const queryClient = new QueryClient();
createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <HashRouter>
      <ThemeProvider>
        <App />
        <Toaster
        position="top-right"
        toastOptions={{
            duration: 3000,
        }}
    />
      </ThemeProvider>
    </HashRouter>
  </QueryClientProvider>
)
