import { createContext, useEffect, useReducer } from "react";
import { login, logout} from "../../api/Consumer";

const initialState = {
  user: null,
  isInitialized: false,
  isAuthenticated: false
};

const AuthContext = createContext({
  ...initialState,
  method: "JWT"
});

export const AuthProvider = ({ children }) => {
  
  return (
    <AuthContext.Provider value={{login, logout}}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
