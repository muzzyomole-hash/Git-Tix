import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("gatetix_user");

      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error("Error loading user:", error);
      localStorage.removeItem("gatetix_user");
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("gatetix_users") || "[]");

    const foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password,
    );

    if (!foundUser) {
      throw new Error("Invalid email or password");
    }

    localStorage.setItem("gatetix_user", JSON.stringify(foundUser));
    setUser(foundUser);

    return foundUser;
  };

  const updateUser = (updatedUser) => {
    const users = JSON.parse(localStorage.getItem("gatetix_users") || "[]");

    const updatedUsers = users.map((u) =>
      u.email === user.email ? updatedUser : u,
    );

    localStorage.setItem("gatetix_users", JSON.stringify(updatedUsers));
    localStorage.setItem("gatetix_user", JSON.stringify(updatedUser));

    setUser(updatedUser);
  };

  const logout = () => {
    localStorage.removeItem("gatetix_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
