
import { createBrowserRouter } from 'react-router-dom'
import Root from '../Root.jsx'
import Home from '../Page/User/Home/Home.jsx';
import Login from '../Page/User/Login/Login.jsx';
import Register from '../Page/User/Register/Register.jsx';
import { ProtectedRouter, PublicRouter } from '../Components/User/ProtectedRouter/ProtectedRouter.jsx';
import Detils from '../Page/User/Detils/Detils.jsx';

 const router = createBrowserRouter([
    {
        path:"/",
        element:<Root/>,
        children:[
            {
                path:"/",
                element:
                <ProtectedRouter>
                  <Home/>  
                </ProtectedRouter>
                

            },
            {
                path:"/:id",
                element:
                <ProtectedRouter>
                <Detils/>
                </ProtectedRouter>
            }
            ,{
                path:"/Login",
                element:
                <PublicRouter>
                 <Login/>   
                </PublicRouter>
                
            },
            {
                path:"/Register",
                element:
                <PublicRouter>
                 <Register/>
                </PublicRouter>
               
            }
        ]
    }


]);
export default router