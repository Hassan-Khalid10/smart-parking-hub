import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import AddCar from "./pages/AddCar";
import ParkingGrid from "./pages/ParkingGrid";
import RemoveCar from "./pages/RemoveCar";
import Emergency from "./pages/Emergency";
import SearchCars from "./pages/SearchCars";
import SortedCars from "./pages/SortedCars";
import WaitingQueue from "./pages/WaitingQueue";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Dashboard /></Layout>} />
          <Route path="/add-car" element={<Layout><AddCar /></Layout>} />
          <Route path="/parking-grid" element={<Layout><ParkingGrid /></Layout>} />
          <Route path="/remove-car" element={<Layout><RemoveCar /></Layout>} />
          <Route path="/emergency" element={<Layout><Emergency /></Layout>} />
          <Route path="/search" element={<Layout><SearchCars /></Layout>} />
          <Route path="/sorted" element={<Layout><SortedCars /></Layout>} />
          <Route path="/queue" element={<Layout><WaitingQueue /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
