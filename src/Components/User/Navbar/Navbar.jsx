import { Link, useNavigate } from "react-router-dom";
import style from './Navbar.module.css'
import { useContext } from "react";
import { UserContext } from "../context/Context.jsx";
export default function Navbar() {
  const {userName , setUserName ,isLogin , setIsLogin} = useContext(UserContext);
  const navegate = useNavigate();
  const handleLogOut = ()=>{
    localStorage.removeItem("userToken");
    setIsLogin(false);
    navegate("/Login")


  }
  
  return (
   <nav className="navbar navbar-expand-lg navbar-Success bg-light shadow-lg p-3 mb-3 bg-body rounded">
  <div className="container-fluid">
    <a className={`navbar-brand fw-bold fs-3 ${style.fontfamily}`} href="#"> 🍕 Pizza</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav m-auto mb-2 mb-lg-0">
        {
          isLogin?
          <>
          
         
           <li className="nav-item">
          <Link className={`nav-link active fw-bold ${style.fontfamily}`} aria-current="page" to={"/"}>Home</Link>
        </li>
        <li className="nav-item">
          <a className={`nav-link active fw-bold ${style.fontfamily}`} aria-current="page" >Welcom {userName.userName}</a>
        </li>
         <li className="nav-item">
          <button className="btn btn-dark active fw-bold" onClick={handleLogOut}>Logout</button>
        </li>
        
 </>

          :

<>

 <li className="nav-item">
          <Link className={`nav-link active fw-bold ${style.fontfamily}`} aria-current="page" to={"/Login"}>Login</Link>
        </li>
         <li className="nav-item">
          <Link className={`nav-link active fw-bold ${style.fontfamily}`} aria-current="page" to={"/Register"}>Register</Link>
        </li>

</>


        }
       
              
      </ul>
    
    </div>
  </div>
</nav>

  )
}
