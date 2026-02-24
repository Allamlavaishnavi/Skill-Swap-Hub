import { useEffect } from "react";
import { io } from "socket.io-client";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";
import SkillMentorPanel from "@/components/SkillMentorPanel";

import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateSwap from "./pages/CreateSwap";
import ReceivedSwaps from "./pages/ReceivedSwaps";
import SentSwaps from "./pages/SentSwaps";
import SwapDetail from "./pages/SwapDetail";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import PublicProfile from "./pages/PublicProfile";

import { toast } from "sonner";

// ✅ Admin imports
import AdminRoute from "./components/AdminRoute";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ReportedSwaps from "./pages/admin/ReportedSwaps";

const queryClient = new QueryClient();

// ================= SOCKET COMPONENT =================
const SocketManager = () => {
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    const socket = io("http://localhost:5000");

    socket.on("connect", () => {
      console.log("Socket connected ✅");

      // Register user ID
      socket.emit("registerUser", user._id);
    });

    socket.on("notification", (data) => {
      console.log("New notification:", data);
      toast(data.message || "You have a new notification 🔔");
    });

    return () => {
      socket.disconnect();
    };
  }, [user]);

  return null;
};

// ================= MAIN APP =================
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <SocketManager />

        <Toaster />
        <Sonner />

        <BrowserRouter>
          <Navbar />

          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/swaps/create"
              element={
                <ProtectedRoute>
                  <CreateSwap />
                </ProtectedRoute>
              }
            />

            <Route
              path="/swaps/received"
              element={
                <ProtectedRoute>
                  <ReceivedSwaps />
                </ProtectedRoute>
              }
            />

            <Route
              path="/swaps/sent"
              element={
                <ProtectedRoute>
                  <SentSwaps />
                </ProtectedRoute>
              }
            />

            <Route
              path="/swaps/:id"
              element={
                <ProtectedRoute>
                  <SwapDetail />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route path="/users/:id" element={<PublicProfile />} />

            {/* ================= ADMIN ROUTES ================= */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="reports" element={<ReportedSwaps />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>

          <SkillMentorPanel />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;