// UserContext.js
import { createContext, useContext, useState } from "react";

 const userContext = createContext();

export function UserContextProvider({ children }) {
  const [user, setUser] = useState(localStorage.getItem("user"));

  return (
    <userContext.Provider value={{ user, setUser }}>
      {children}
    </userContext.Provider>
  );
}
export const useAuth = () => useContext(userContext);
