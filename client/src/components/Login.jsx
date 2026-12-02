import React, { useEffect, useState } from 'react'
import LoginValidation from './Loginvalidation'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import {Link} from 'react-router-dom'
import logo_icon from '../assets/logo.png'

const Login = () => {
  const [values,setValues] = useState({
    email: "",
    password: ""

  })
  const handleInput = (e) => {
    setValues(prev=>({...prev,[e.target.name]:[e.target.value]}))
  }
  const navigate = useNavigate();
  const [errors,setErrors] = useState({})
  axios.defaults.withCredentials = true;
  useEffect(()=>{
    axios.get('http://localhost:8080/')
    .then(res=>{
      if(res.data.valid){
        if(res.session.role === 'admin'){
          navigate('/admindashboard')
        }
        else{
          navigate('/myhouses')
        }
      }
      else{
        navigate('/login')
      }
    })
    .catch(err=>{
      console.log(err)
    })
  },[])
  const handleSubmit = (e) => {
    e.preventDefault();
    const err = LoginValidation(values)
    setErrors(err)
    if(err.email === "" && err.password === ""){
    axios.post('http://localhost:8080/receive', values)
    .then(res=>{
      if(res.data.status === "Success"){
      if(res.data.role === "tenant"){
        navigate('/myhouses')
      } 
      else if(res.data.role === "admin"){
        navigate('/admindashboard')
      }
    }
      else{
        alert("Invalid username or password!");
      }
    })
    .catch(err=>console.log(err))
  }

}

  return (
    <div className='main vh-100' style={{background: '#2d0a1e', minHeight: '100vh'}}>
        <div className='d-flex text-center align-items-center justify-content-center'>
                   <h1 className='fw-bold' style={{color: '#fff3e6',}}>Welcome to</h1>
                  <img src={logo_icon} alt="" style={{width:'200px'}} />
            </div>
        <div className='container'style={{background: '#fff3a6', padding: '30px', borderRadius: '20px', position: 'relative', top: '100px'}}>
          <div className='header text-center'>
            <h1 className='fw-bold'>Log<b className='text-primary'>in</b></h1>
            <p className='fw-bold fs-2'>Welcome to KejaPay</p>
          </div>
            <form action="" onSubmit={handleSubmit}>
                <div className='mb-3'>
                  <label htmlFor="email">Email:</label>
                  <input type="email" placeholder='you@gmail.com' name='email' className='form-control rounded' onChange={handleInput} />
                  {errors.email && <span className='text-danger'>{errors.email}</span>}
                </div>
                <div className='mb-3'>
                  <label htmlFor="password">Password:</label>
                  <input type="password" placeholder='********' name='password' className='form-control rounded' onChange={handleInput} />
                  {errors.password && <span className='text-danger'>{errors.password}</span>}
                </div>
                <input type="checkbox" name="" id="" className='mb-3'/> You agree to our terms and condition!
                <button type='submit' className='btn btn-success w-100 mb-3'>Login</button>
            </form>
            <div className='d-flex gap-2 align-items-center justify-content-start'>
              <p className='fw-bold fs-3'>Dont have an account?</p>
             <Link to="/register" className="text-decoration-underline fs-4 fw-bold" style={{color: '#2d0a1e'}}>Create Account</Link>
             </div>
        </div>
      </div>
  )
}

export default Login
