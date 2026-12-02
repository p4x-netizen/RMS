import React, { useState } from 'react'
import RegisterValidation from './RegisterValidation'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import "../css/register.css"
import logo_icon from '../assets/logo.png'

const Register = () => {
    const [values,setValues] = useState({
        email: "",
        name: "",
        role: "",
        password: ""

    })
    const handleInput = (e) => {
        setValues(prev=>({...prev,[e.target.name]:[e.target.value]}))
    }
    const [errors,setErrors] = useState({});
    const navigate = useNavigate();
    const handleSubmit = (e) =>{
        e.preventDefault();
        const err = RegisterValidation(values)
        setErrors(err)
        if(err.email === "" && err.name === "" && err.role === "" && err.password === ""){
        axios.post('http://localhost:8080/create', values)
        .then(res=>{
            navigate('/login')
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
          <div className='container' style={{background: '#fff3a6', padding: '30px', borderRadius: '20px', position: 'relative', top: '100px'}}>
              
              <div>
                <div className='header text-center'>
                    <h1 className='fw-bold fs-1 text-align-center'>Regis<b className='text-primary fw-bold fs-1'>ter</b></h1>
                    <p className='fw-bold fs-2'>Create an account to manage your rentals</p>
                </div>
                  <form action="" onSubmit={handleSubmit}>
                    <div className='mb-3'>
                        <label htmlFor="email">Email:</label>
                        <input type="email" placeholder='you@example.com' name = "email" className='form-control rounded' onChange={handleInput}/>
                        {errors.email && <span className='text-danger'>{errors.email}</span>}
                    </div>
                    <div className='mb-3'>
                        <label htmlFor="name">FullName:</label>
                        <input type="text" placeholder='Sarah Jenkins' name='name' className='form-control rounded' onChange={handleInput}/>
                        {errors.name && <span className='text-danger'>{errors.name}</span>}
                    </div>
                    <div className='mb-3'>
                        <label htmlFor="role">Role:</label>
                        <select name="role" id="" className='form-control rounded' onChange={handleInput}>
                            <option value="">Select role</option>
                            <option value="tenant">tenant</option>
                        </select>
                        {errors.role && <span className='text-danger'>{errors.role}</span>}
                    </div>
                    <div className='mb-3'>
                        <label htmlFor="password">Password:</label>
                        <input type="password" placeholder='********' name='password' className='form-control rounded' onChange={handleInput}/>
                        {errors.password && <span className='text-danger'>{errors.password}</span>}
                    </div>
                    <input type="checkbox" className='mb-3'/> You agree to our terms and conditions!
                    <button type='submit' className='btn btn-success w-100 mb-3'>Register</button>
                  </form>
                 <div className='d-flex gap-2 align-items-center justify-content-start'>
                 <p className='fw-bold fs-3'>Dont have an account?</p>
                  <Link to="/login" className="text-decoration-underline fs-4 fw-bold" style={{color: '#2d0a1e'}}>Login</Link>
                 </div> 
                 
              </div>
          </div>
    </div>
  )
}

export default Register
