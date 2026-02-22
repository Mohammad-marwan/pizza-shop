import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";


export const UserContext = createContext();

const UserContextProvider = ({children})=>{
    const [userName , setUserName] = useState({});
    const [isLogin , setIsLogin] = useState(localStorage.getItem("userToken")?true:false);
    useEffect(()=>{
        const token = localStorage.getItem("userToken");
        if(token){
            const decoded = jwtDecode(token);
            setUserName(decoded);
            

        }

    },[])

   return <UserContext.Provider value={{userName , setUserName , isLogin , setIsLogin}}>
        {children}

    </UserContext.Provider>

}
export default  UserContextProvider;