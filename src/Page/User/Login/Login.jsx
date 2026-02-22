import axios from "axios";
import { useFormik } from "formik"
import { jwtDecode } from "jwt-decode";
import * as yup from "yup"
import { UserContext } from "../../../Components/User/context/Context.jsx";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const {userName , setUserName ,isLogin , setIsLogin} = useContext(UserContext);
  const navigate = useNavigate();
  const schema = yup.object({
    email:yup.string().email().required(),
  password:yup.string().max(8).min(4).required(),
})
const formik = useFormik({

  initialValues:{
    email:"",
    password:""
  },onSubmit:handleLogin,
  validationSchema:schema
});

 async function handleLogin(){
  try{
    const {data} = await axios.post('https://smartphone-store-1.onrender.com/auth/login',formik.values);
    if(data.message == "success"){
      localStorage.setItem("userToken",data.token);
      const decoded = jwtDecode(data.token);
      setUserName(decoded);
      setIsLogin(true);
      navigate("/")

    }
    console.log(data)


  }catch(error){
    console.log(error)


  }


}
  return (
    <div className='d-flex flex-column justify-content-center align-items-center'>
     <form onSubmit={formik.handleSubmit} className='d-flex flex-column justify-content-center align-items-center w-50  border border-2 p-4 shadow p-3 mb-5 bg-body rounded'>
  <div className="form-floating mb-3 w-50">
    <input type="email" name="email" value={formik.values.email} onChange={formik.handleChange} className="form-control" id="floatingInput" placeholder="name@example.com" />
    <label htmlFor="floatingInput">Email address</label>
    {formik.errors.email && formik.touched.email?<div className="alert alert-danger">{formik.errors.email}</div>:null}
  </div>
  <div className="form-floating w-50">
    <input type="password" name="password" value={formik.values.password} onChange={formik.handleChange} className="form-control" id="floatingPassword" placeholder="Password" />
    <label htmlFor="floatingPassword">Password</label>
        {formik.errors.password && formik.touched.password?<div className="alert alert-danger">{formik.errors.password}</div>:null}
  </div> 
  <button type='submit' className='btn btn-dark mt-3'>submit</button>
</form>
 </div>
  )
}
