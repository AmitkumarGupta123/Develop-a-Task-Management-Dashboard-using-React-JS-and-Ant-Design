import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import DashboardLayout from "./components/Layout/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Users from "./pages/Users";
import Login from "./pages/Login";

function App() {

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Save theme
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <Router>

      <Routes>

        {/* Login */}
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* Default */}
        <Route
          path="/"
          element={
            isLoggedIn
              ? <Navigate to="/dashboard" replace />
              : <Navigate to="/login" replace />
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            isLoggedIn ? (
              <DashboardLayout
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                setIsLoggedIn={setIsLoggedIn}   // ✅ FIX ADDED
              >
                <Dashboard />
              </DashboardLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Tasks */}
        <Route
          path="/tasks"
          element={
            isLoggedIn ? (
              <DashboardLayout
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                setIsLoggedIn={setIsLoggedIn}   // ✅ FIX ADDED
              >
                <Tasks />
              </DashboardLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Users */}
        <Route
          path="/users"
          element={
            isLoggedIn ? (
              <DashboardLayout
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                setIsLoggedIn={setIsLoggedIn}   // ✅ FIX ADDED
              >
                <Users darkMode={darkMode} />
              </DashboardLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </Router>
  );
}

export default App;