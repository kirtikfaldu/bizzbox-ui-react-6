import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import Header from "../components/Header";

const AppRoutes = () => {
  return (
    <>
      {/* Header always visible */}
      <Header />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
