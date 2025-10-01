import { createContext, useContext } from "react";

const AuthContext = createContext<any>(true);
export const useAuth = () => useContext(AuthContext);