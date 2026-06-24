import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import Login from "./Pages/Login.jsx";
import BookCall from "./Pages/BookCall.jsx";
import Checkout from "./Pages/Checkout.jsx"; // ✅ added
import About from "./Pages/AboutUs.jsx";
import PrivacyPolicy from "./Pages/PrivacyPolicy.jsx";
import TermsOfService from "./Pages/TermsOfService.jsx";
import RefundPolicy from "./Pages/RefundPolicy.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Main Website (home) */}
        <Route path="/" element={<App />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Book a Call Page */}
        <Route path="/book-call" element={<BookCall />} />

        {/* ✅ Checkout Page */}
        <Route path="/checkout/:plan" element={<Checkout />} />

        <Route path="/About" element={<About />} />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />


        
<Route path="/terms-of-service" element={<TermsOfService />} />

<Route path="/refund-policy" element={<RefundPolicy />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
