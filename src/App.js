import React from "react";
import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import AdminPage from "./pages/AdminPage";
import InquiryPage from "./pages/InquiryPage";
import CustomizePage from "./pages/CustomizePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/inquiry" element={<InquiryPage />} />
      <Route path="/customize" element={<CustomizePage />} />
    </Routes>
  );
}

export default App;
