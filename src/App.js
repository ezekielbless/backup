import React from "react";
import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import AdminPage from "./pages/AdminPage";
import InquiryPage from "./pages/InquiryPage";
import CustomizePage from "./pages/CustomizePage";
import CustomizeDesignPage from "./pages/CustomizeDesignPage";
import DesignGalleryPage from "./pages/DesignGalleryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/inquiry" element={<InquiryPage />} />
      <Route path="/customize" element={<CustomizePage />} />
      <Route path="/customize-design" element={<CustomizeDesignPage />} />
      <Route path="/gallery" element={<DesignGalleryPage />} />
    </Routes>
  );
}

export default App;
