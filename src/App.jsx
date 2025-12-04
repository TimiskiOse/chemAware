import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Pages/Home";
import Register from "./Pages/Register";
import SignIn from "./Pages/SignIn";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user, setUser, logoutUser } = useAuth();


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
              <Home user={user} onLogout={() => { logoutUser(); setUser(null) }} />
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