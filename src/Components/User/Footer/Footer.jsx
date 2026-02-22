import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { UserContext } from '../context/Context';

export default function Footer() {
  const {userName , setUserName ,isLogin , setIsLogin} = useContext(UserContext);
  return (
   <footer className="bg-light text-center p-4 mt-5">
  <div className="container">

    <h4 className="fw-bold">🍕 Pizza Shop</h4>
    <p className="text-muted">Fresh & Hot Pizza Everyday</p>

    <div className="d-flex justify-content-center gap-4 fs-4">
      <a href="#" className="text-dark">
        <i className="bi bi-facebook"></i>
      </a>

      <a href="#" className="text-dark">
        <i className="bi bi-instagram"></i>
      </a>

      <a href="#" className="text-dark">
        <i className="bi bi-twitter-x"></i>
      </a>

      <a href="#" className="text-dark">
        <i className="bi bi-whatsapp"></i>
      </a>
    </div>

    <p className="mt-3 mb-0 fw-bold">
      © {new Date().getFullYear()} All Rights Reserved
    </p>

  </div>
</footer>




  )
}
