import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import Overview from "./pages/Overview";
import LiveTransactions from "./pages/LiveTransactions";
import PayoutQueue from "./pages/PayoutQueue";
import EscrowBlocks from "./pages/EscrowBlocks";
import PaymentMethods from "./pages/PaymentMethods";
import LoansCredit from "./pages/LoansCredit";
import ProofCenter from "./pages/ProofCenter";
import Billing from "./pages/Billing";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import ApiWebhooks from "./pages/ApiWebhooks";
import Security from "./pages/Security";
import NotFound from "./pages/NotFound";
import MouArchive from "./pages/MouArchive";
import Acceptance from "./pages/Acceptance";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Overview />} />
            <Route path="/transactions" element={<LiveTransactions />} />
            <Route path="/payouts" element={<PayoutQueue />} />
            <Route path="/escrow" element={<EscrowBlocks />} />
            <Route path="/payment-methods" element={<PaymentMethods />} />
            <Route path="/loans" element={<LoansCredit />} />
            <Route path="/proof-center" element={<ProofCenter />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/api" element={<ApiWebhooks />} />
            <Route path="/security" element={<Security />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/mou" element={<MouArchive />} />
            <Route path="/acceptance" element={<Acceptance />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
