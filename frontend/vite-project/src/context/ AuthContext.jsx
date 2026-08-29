import {
  createContext,
  useState,
} from "react";

import { logoutUser } from "../services/auth.service";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    return savedUser
      ? JSON.parse(savedUser)
      : null;
  });

  const handleSetUser = (userData) => {
    setUser(userData);

    if (userData) {
      localStorage.setItem(
        "user",
        JSON.stringify(userData)
      );
    } else {
      localStorage.removeItem("user");
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } finally {
      handleSetUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser: handleSetUser,
        logout: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;