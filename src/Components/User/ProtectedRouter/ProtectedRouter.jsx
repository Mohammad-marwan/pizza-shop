import { Navigate } from "react-router-dom";

export const ProtectedRouter = ({children})=>{

const token = localStorage.getItem("userToken");
if(!token){
    return <Navigate to="/Login"/>
}

 return children

}


export const PublicRouter = ({children})=>{

const token = localStorage.getItem("userToken");
if(token){
    return <Navigate to="/"/>
}

 return children

}

