import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom'
import axios from 'axios'
import logo_icon from '../../assets/logo.png'
import AdminSidebar from './AdminSidebar';



const HousesEdit = () => {
  const [values,setValues] = useState({})
  const {id} = useParams();
  const navigate = useNavigate();
  const handleInput = (e) =>{
    setValues(prev=>({...prev,[e.target.name]:e.target.value}))
  }
  const handleSubmit = (e) =>{
    e.preventDefault();
    axios.put('http://localhost:8080/updatehouse/' +id, values)
    .then(res=>{
      navigate('/admindashboard')
    })
    .catch(err=>console.log(err))
  }

  useEffect(()=>{
    axios.get('http://localhost:8080/house/' +id)
    .then(res=>{
      setValues(res.data[0])
    })
    .catch(err=>console.log(err))
  },[id])

  return (
    <div className='d-flex align-items-center justify-content-center'>

      <div className='container' style={{marginTop: "100px", background: '#2d0a1e', padding: '30px', borderRadius: '15px',color: "#fff3e6"}}>
                <div className='text-start'>
                  <h1 className='fw-bold fs-1'>Welcome to <span><img src={logo_icon} alt="" style={{width: "200px"}}/></span></h1>
                </div>
        <div className='d-flex align-items-center justify-content-between'>
          <h1 className='fw-bold fs-1'>Edit Houses</h1>
          <Link to='/admindashboard' className='btn btn-success'>Back</Link>
        </div>
          <form action="" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="">House Number:</label>
              <input type="number" className='form-control rounded' placeholder='001' name='house_number' value={values.house_number} onChange={handleInput} required/>
            </div>
            <div className='mb-3'>
                <label htmlFor="">Type</label>
                <select name="type" id="" className='form-control rounded' value={values.type} onChange={handleInput}>
                  <option value="">Edit house type</option>
                  <option value="single-room">single-room</option>
                  <option value="bed-sitter">bed-sitter</option>
                  <option value="double-room">double-room</option>
                  <option value="classic">classic</option>
                </select>
            </div>
            <div className="mb-3">
              <label htmlFor="">Rent:</label>
              <input type="number" className='form-control' placeholder='1000' name='rent' required value={values.rent} onChange={handleInput} />
            </div>
            <div className="mb-3">
              <label htmlFor="">Status:</label>
              <select name="status" id="" className='form-control rounded' value={values.status} onChange={handleInput}>
                <option value="">Edit house status</option>
                <option value="vacant">vacant</option>
                <option value="occupied">occupied</option>
              </select>
            </div>
            <button type='submit' className='btn btn-success w-100 rounded'>Edit House</button>
          </form>
      </div>
    </div>
  )
}

export default HousesEdit
