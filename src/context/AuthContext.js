import React, { createContext, useState, useContext } from "react";
// import api from '../api/axios'; // Ensure this path is correct

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    return token ? { token } : null;
  });
  // const [loading, setLoading] = useState(false); // Unused for now

  // useEffect(() => {
  //   // Token is checked in initial state, so we don't need this effect for sync check
  // }, []);

  const login = async (email, password) => {
    // Replace with actual API call
    console.log("Login attempt", email, password);
    // const response = await api.post('/login', { email, password });
    // const { token, user } = response.data;

    // MOCK LOGIN FOR NOW
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockToken = "mock-jwt-token";
        localStorage.setItem("token", mockToken);
        setUser({ email, token: mockToken });
        resolve(true);
      }, 500);
    });
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const register = async (name, email, password) => {
    // Replace with actual API call
    console.log("Register attempt", name, email, password);
    // await api.post('/register', { name, email, password });

    // MOCK REGISTER
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
      }, 500);
    });
  };

  const value = {
    user,
    login,
    logout,
    register,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
