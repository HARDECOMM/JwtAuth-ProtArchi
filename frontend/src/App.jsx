import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import FarmerDashboard from "./pages/FarmerDashboard";
import MillDashboard from "./pages/MillDashboard";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* PUBLIC */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* PROTECTED */}
              <Route element={<ProtectedRoute />}>
                <Route element={<RoleRoute allowedRoles={["farmer"]} />}>
                  <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
                </Route>

                <Route element={<RoleRoute allowedRoles={["mill"]} />}>
                  <Route path="/mill-dashboard" element={<MillDashboard />} />
                </Route>
              </Route>

              {/* DEFAULT REDIRECT */}
              <Route path="/" element={<Navigate to="/login"/>} />
              <Route path="*" element={<Navigate to="/login"/>} />
            </Routes>
          </main>
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;