import { useFormik } from 'formik'
import * as yup from 'yup'
import axios from 'axios';

export default function Register() {
    const schema = yup.object({
        userName:yup.string().max(10).min(5).required(),
        email:yup.string().email().required(),
        password:yup.string().max(8).min(4).required(),
    })
    const formik = useFormik({
        initialValues:{
            userName:"",
            email:"",
            password:""
        },onSubmit:handleRegister,
        validationSchema:schema
    })
    async function handleRegister(){
       const {data} = await axios.post(`https://smartphone-store-1.onrender.com/auth/register`,formik.values)
       console.log(data)

    }

   
  return (
 <div className='d-flex flex-column justify-content-center align-items-center'>
     <form onSubmit={formik.handleSubmit}  className='d-flex flex-column justify-content-center align-items-center w-50  border border-2 p-4 shadow p-3 mb-5 bg-body rounded'>
     <div className="form-floating mb-3 w-50">
    <input type="text" name="userName" value={formik.values.userName} onChange={formik.handleChange} className="form-control" id="floatingInputName" placeholder="userName" />
    <label htmlFor="floatingInput">userName</label>
    {formik.errors.userName && formik.touched.userName?<div className='alert alert-danger'>{formik.errors.userName}</div>:null}
  </div>
  <div className="form-floating mb-3 w-50">
    <input type="email"  name="email" value={formik.values.email} onChange={formik.handleChange} className="form-control" id="floatingInput" placeholder="name@example.com" />
    <label htmlFor="floatingInput">Email address</label>
    {formik.errors.email && formik.touched.email?<div className='alert alert-danger'>{formik.errors.email}</div>:null}
  </div>
  <div className="form-floating w-50">
    <input type="password" name="password" value={formik.values.password} onChange={formik.handleChange} className="form-control" id="floatingPassword" placeholder="Password" />
    <label htmlFor="floatingPassword">Password</label>
    {formik.errors.password && formik.touched.password?<div className='alert alert-danger'>{formik.errors.password}</div>:null}
  </div> 
  <button type='submit' className='mt-3 btn btn-dark'>Send</button>
</form>
 </div>

  )
}
