import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./Pages/Home";
import Register from "./Pages/Register";
import SignIn from "./Pages/SignIn";

import { getCurrentUser, logoutUser } from "./auth/auth";

export default function App() {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      const currentUser = await getCurrentUser();
      if (currentUser) setUser(currentUser);
      setCheckingSession(false);
    };
    loadSession();
  }, []);

  if (checkingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-emerald-600">
        Loading ChemAware...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>

        {/* ----------------------- */}
        {/*   PROTECTED HOME PAGE   */}
        {/* ----------------------- */}
        <Route
          path="/home"
          element={
            user ? (
              <Home user={user} onLogout={() => { logoutUser(); setUser(null); }} />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />

        {/* ----------------------- */}
        {/*        SIGN IN          */}
        {/* ----------------------- */}
        <Route
          path="/signin"
          element={
            user ? (
              <Navigate to="/home" replace />
            ) : (
              <SignIn onAuthSuccess={(u) => setUser(u)} />
            )
          }
        />

        {/* ----------------------- */}
        {/*       REGISTER          */}
        {/* ----------------------- */}
        <Route
          path="/register"
          element={
            user ? (
              <Navigate to="/home" replace />
            ) : (
              <Register onAuthSuccess={(u) => setUser(u)} />
            )
          }
        />

        {/* DEFAULT ROUTE */}
        <Route path="*" element={<Navigate to="/signin" />} />
      </Routes>
    </BrowserRouter>
  );
}
