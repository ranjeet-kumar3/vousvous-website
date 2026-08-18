import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import DeleteAccount from "./pages/DeleteAccount";
import Share from "./pages/Share";
import NotFound from "./pages/NotFound";
import { Toaster } from "sonner";
// import About from "./pages/About"


const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      {/* <Route path="/about" element={<About/>}/> */}
      <Route path="/delete-account" element={<DeleteAccount />} />
      <Route path="/share" element={<Share />} />
      <Route path="*" element={<NotFound />} />

    </Routes>
    <Toaster position="top-right" richColors />
  </BrowserRouter>
);

export default App;
