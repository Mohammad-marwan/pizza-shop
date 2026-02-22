import React from 'react'
import { RouterProvider } from 'react-router-dom'
import router from './routes/router.jsx'
import UserContextProvider from './Components/User/context/Context.jsx'


export default function App() {
  return (
 <UserContextProvider>

  <RouterProvider router={router}/>
 </UserContextProvider>
   
    
    
  
    
    
  )
}
