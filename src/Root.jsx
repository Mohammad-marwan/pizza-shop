import { Outlet } from "react-router-dom";
import Navbar from "./Components/User/Navbar/Navbar.jsx";
import Footer from "./Components/User/Footer/Footer.jsx";

export default function () {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}
