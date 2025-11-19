import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppContextProvider({ children }) {
  // Exemple d'état global minimal
  const [theme] = useState("light");

  return (
    <AppContext.Provider value={{ theme }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
