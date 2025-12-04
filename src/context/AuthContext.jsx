import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser, logoutUser } from "../auth/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const load = async () => {
      const u = await getCurrentUser();
      if (u) setUser(u);
      setCheckingSession(false);
    };
    load();
  }, []); // ← runs ONLY on FIRST load

  if (checkingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-emerald-600">
        Loading ChemAware...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
