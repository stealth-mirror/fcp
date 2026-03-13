import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface MockAuthContextType {
  isMockMode: boolean;
  toggleMockMode: () => void;
  mockUser: {
    name: string;
    email: string;
    role: "admin";
    avatar: string;
  } | null;
}

const MockAuthContext = createContext<MockAuthContextType>({
  isMockMode: false,
  toggleMockMode: () => {},
  mockUser: null,
});

export const useMockAuth = () => useContext(MockAuthContext);

const MOCK_USER = {
  name: "Test Admin",
  email: "admin@fundbridge.dev",
  role: "admin" as const,
  avatar: "TA",
};

export const MockAuthProvider = ({ children }: { children: ReactNode }) => {
  const [isMockMode, setIsMockMode] = useState(() => {
    return localStorage.getItem("fb_mock_mode") === "true";
  });

  useEffect(() => {
    localStorage.setItem("fb_mock_mode", isMockMode ? "true" : "false");
  }, [isMockMode]);

  return (
    <MockAuthContext.Provider
      value={{
        isMockMode,
        toggleMockMode: () => setIsMockMode((p) => !p),
        mockUser: isMockMode ? MOCK_USER : null,
      }}
    >
      {children}
    </MockAuthContext.Provider>
  );
};
