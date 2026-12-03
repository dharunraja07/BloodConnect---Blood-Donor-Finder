import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import DonorRegistration from "./components/DonorRegistration.jsx";
import BloodRequests from "./components/BloodRequests.jsx";
import DonorSearch from "./components/DonorSearch.jsx";
import RequestTracking from "./components/RequestTracking.jsx";
import AppLayout from "./layout/applayout.jsx";
import PublicLayout from "./layout/publiclayout.jsx";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<App />} />
          <Route path="/donor-registration" element={<DonorRegistration />} />
          <Route path="/blood-requests" element={<BloodRequests />} />
          <Route path="/donor-search" element={<DonorSearch />} />
          <Route path="/request-tracking" element={<RequestTracking />} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>
);
