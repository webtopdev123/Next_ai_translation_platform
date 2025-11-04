'use client'

import React, { createContext, useContext, useEffect, useState } from 'react';

// Define a custom user interface that matches what our backend returns
interface CustomUser {
  uid: string;
  email: string;
  display_name?: string;
  photo_url?: string;
  email_verified: boolean;
  provider?: string;
}

interface AuthContextType {
  user: CustomUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<CustomUser>;
  signup: (email: string, password: string) => Promise<CustomUser>;
  googleLogin: () => Promise<CustomUser>;
  googleSignup: () => Promise<CustomUser>;
  logout: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => { throw new Error('AuthContext not initialized'); },
  signup: async () => { throw new Error('AuthContext not initialized'); },
  googleLogin: async () => { throw new Error('AuthContext not initialized'); },
  googleSignup: async () => { throw new Error('AuthContext not initialized'); },
  logout: async () => { throw new Error('AuthContext not initialized'); },
  checkAuthStatus: async () => { throw new Error('AuthContext not initialized'); },
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<CustomUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Check authentication status by calling the backend /me endpoint
  const checkAuthStatus = async () => {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_BASE + "/auth/me", {
        method: "GET",
        credentials: "include", // Include cookies
      });
      
      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Failed to check auth status:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Login function
  const login = async (email: string, password: string): Promise<CustomUser> => {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_BASE + "/auth/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, days: 7 }),
      });
      
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        try {
          const j = JSON.parse(text);
          throw new Error(j?.error?.message || text || "Login failed");
        } catch {
          throw new Error(text || "Login failed");
        }
      }

      const responseData = await res.json();
      const userData = responseData.user;
      
      // Update the user state
      setUser(userData);
      return userData;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  // Signup function
  const signup = async (email: string, password: string): Promise<CustomUser> => {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_BASE + "/auth/sign_up", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, days: 7 }),
      });
      
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        try {
          const j = JSON.parse(text);
          throw new Error(j?.error?.message || text || "Signup failed");
        } catch {
          throw new Error(text || "Signup failed");
        }
      }

      const responseData = await res.json();
      const userData = responseData.user;
      
      // Update the user state
      setUser(userData);
      return userData;
    } catch (error) {
      console.error("Signup failed:", error);
      throw error;
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await fetch(process.env.NEXT_PUBLIC_API_BASE + "/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
      // Even if logout fails, clear the user state
      setUser(null);
    }
  };

  // Google Login function
  const googleLogin = async (): Promise<CustomUser> => {
    try {
      // Import the Google login function from firebaseClient
      const { googleLoginAndExchange } = await import('@/lib/firebaseClient');
      const userData = await googleLoginAndExchange();
      
      // Update the user state
      setUser(userData);
      return userData;
    } catch (error) {
      console.error("Google login failed:", error);
      throw error;
    }
  };

  // Google Signup function
  const googleSignup = async (): Promise<CustomUser> => {
    try {
      // Import the Google signup function from firebaseClient
      const { googleSignupAndExchange } = await import('@/lib/firebaseClient');
      const userData = await googleSignupAndExchange();
      
      // Update the user state
      setUser(userData);
      return userData;
    } catch (error) {
      console.error("Google signup failed:", error);
      throw error;
    }
  };

  useEffect(() => {
    // Check authentication status when the component mounts
    checkAuthStatus();
  }, []);

  const value = {
    user,
    loading,
    login,
    signup,
    googleLogin,
    googleSignup,
    logout,
    checkAuthStatus,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 