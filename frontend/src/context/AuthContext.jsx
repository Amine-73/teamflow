import { createContext,useState,useEffect,useContext } from "react";
import { loginUser,getCurrentUser } from "../services/authService";


export const AuthContext=createContext()




export const AuthProvider=({children})=>{

    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isInitializing, setIsInitializing] = useState(true);
    

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                // 1. Retrieve saved token
                const savedToken=sessionStorage.getItem("token");

                // 2. Check if token exists
                if(savedToken){
                    setToken(savedToken);
                    const user = await getCurrentUser(savedToken);
                    setUser(user);
                }
                

            } catch (error) {
                sessionStorage.removeItem("token");
                setToken(null);
                setUser(null);

            } finally {
                setIsInitializing(false);
            }
        };

        initializeAuth();
    }, []);

    const login = async (credentials) => {
        const result=await loginUser(credentials)
        sessionStorage.setItem("token", result.token);
        setUser({
            userId:result.userId,
            username:result.username,
            email:result.email
        })
        setToken(result.token);

        return result;
    };

    const logout=()=>{
        setToken(null);
        setUser(null);
        sessionStorage.removeItem("token");
    }

    
    return (
    <AuthContext.Provider value={{ user, token, login,logout ,isInitializing}}>
        {children}
    </AuthContext.Provider>
);
}

export const useAuth = () => {
        const context = useContext(AuthContext);

        if (!context) {
            throw new Error("useAuth must be used within AuthProvider");
        }

        return context;
    };