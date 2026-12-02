import React, { useState } from 'react'
import AdminSidebar from './AdminSidebar'
import logo_icon from '../../assets/logo.png'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Adminhouses = () => {
const [values,setValues] = useState({
  house_number: "",
  type: "",
  rent: "",
  status: ""
})
const handleInput = (e)=>{
  setValues(prev=>({...prev,[e.target.name]:[e.target.value]}))
}
const navigate = useNavigate();
const handleSubmit =(e) =>{
  e.preventDefault();
  axios.post('http://localhost:8080/houses', values)
  .then(res=>{
    navigate('/admindashboard')
  })
  .catch(err=>console.log(err))
}


  return (
    <div className='d-flex align-items-start justify-content-between'>
      <div>
      <AdminSidebar/>
      </div>
      <div className="container" style={{marginTop: "100px", background: '#2d0a1e', padding: '30px', borderRadius: '15px',color: "#fff3e6"}}>
        <div className='text-start'>
          <h1 className='fw-bold fs-1'>Welcome to <span><img src={logo_icon} alt="" style={{width: "200px"}}/></span></h1>
        </div>
        <form action="" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="housenumber:">HouseNumber:</label>
            <input type="number" className='form-control rounded' placeholder='001' name='house_number' onChange={handleInput}/>
          </div>
          <div className="mb-3">
            <label htmlFor="type">Type:</label>
            <select name="type" id="" className='form-control' onChange={handleInput}>
              <option value="">Select House type..</option>
              <option value="single-room">single-room</option>
              <option value="bed-sitter">bed-sitter</option>
              <option value="double-room">double-room</option>
              <option value="classic">classic</option>
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="Rent">Rent</label>
            <input type="number" placeholder='1000' className='form-control rounded' name='rent' onChange={handleInput}/>
          </div>
          <div className="mb-3">
            <label htmlFor="">Status</label>
            <select name="status" id="" className='form-control rounded' onChange={handleInput}>
              <option value="">House Status</option>
              <option value="vacant">Vacant</option>
              <option value="occupied">occupied</option>
            </select>
          </div>
          <button type='submit' className='btn btn-success mb-3 w-100'>Add House</button>
        </form>
      </div>
    </div>
  )
}

export default Adminhouses
