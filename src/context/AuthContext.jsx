import { createContext, useState, useContext, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStoredUser();
  }, []);

  async function loadStoredUser() {
    try {
      const storedUser = await AsyncStorage.getItem("@kampusmarket_user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.log("Gagal memuat data user:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function login(userData) {
    try {
      await AsyncStorage.setItem("@kampusmarket_user", JSON.stringify(userData));
      setUser(userData);
    } catch (error) {
      console.log("Gagal menyimpan data login:", error);
    }
  }

  async function logout() {
    try {
      await AsyncStorage.removeItem("@kampusmarket_user");
      setUser(null);
    } catch (error) {
      console.log("Gagal logout:", error);
    }
  }

  const value = {
    user,
    isLoggedIn: !!user,
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus dipakai di dalam AuthProvider");
  }
  return context;
}