import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Publishing from './pages/Publishing';
import Media from './pages/Media';
import Retail from './pages/Retail';
import OnlineRetail from './pages/OnlineRetail';
import FoodService from './pages/FoodService';
import RealEstate from './pages/RealEstate';
import ITSupport from './pages/ITSupport';
import MaintenanceRepair from './pages/MaintenanceRepair';
import Dromonaut from './pages/Dromonaut';
import Apps from './pages/Apps';
import AuthCallback from './pages/AuthCallback';
import AuthError from './pages/AuthError';
// MODULE_IMPORTS_START
// MODULE_IMPORTS_END

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    {/* MODULE_PROVIDERS_START */}
    {/* MODULE_PROVIDERS_END */}
    <TooltipProvider>
      <Toaster />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/publishing" element={<Publishing />} />
          <Route path="/media" element={<Media />} />
          <Route path="/retail" element={<Retail />} />
          <Route path="/online-retail" element={<OnlineRetail />} />
          <Route path="/food-service" element={<FoodService />} />
          <Route path="/real-estate" element={<RealEstate />} />
          <Route path="/it-support" element={<ITSupport />} />
          <Route path="/maintenance-repair" element={<MaintenanceRepair />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/apps/dromonaut" element={<Dromonaut />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/auth/error" element={<AuthError />} />
          <Route path="*" element={<Index />} />
          {/* MODULE_ROUTES_START */}
          {/* MODULE_ROUTES_END */}
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    {/* MODULE_PROVIDERS_CLOSE */}
  </QueryClientProvider>
);

export default App;

