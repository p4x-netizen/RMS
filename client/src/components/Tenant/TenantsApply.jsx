import React, { useEffect, useState } from 'react'
import TenantSidebar from './TenantSidebar'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import {toast, Toaster} from 'react-hot-toast'

const TenantsApply = () => {
  const {id} = useParams();
  const [data,setData] = useState({})
  const [values,setValues] = useState({
    name: "",
    phone: "",
    house_id: id,
    move_in: ""
  })
const handleInput = (e) =>{
  setValues(prev=>({...prev,[e.target.name]:e.target.value}))
}
const navigate = useNavigate();
const handleSubmit = (e)=>{
  e.preventDefault();
  axios.post('http://localhost:8080/apply', values)
  .then(res=>{
    toast.success('Application sent successfully');
    navigate('/myhouses')
  })
  .catch(err=>console.log(err))
}

useEffect(()=>{
  axios.get('http://localhost:8080/apply/' +id)
  .then(res=>{
    setData(res.data[0])
  })
  .catch(err=>console.log(err))
},[id])
  return (
    <div>
      <div style={{position: "fixed", top: "0", left: "0"}}>
      <TenantSidebar/>
      </div>
      <div className="container" style={{marginTop: "70px", background: '#2d0a1e', padding: '30px', borderRadius: '15px',color: "#fff3e6"}}>
        <Toaster position='top-right'/>
        <form action="" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="">Name:</label>
            <input type="text" name='name' placeholder='John Doe' className='form-control rounded' onChange={handleInput} />
          </div>
          <div className="mb-3">
            <label htmlFor="">Phone:</label>
            <input type="number" name='phone' placeholder='0712 345 678' className='form-control rounded' onChange={handleInput} />
          </div>
          <div className="mb-3">
            <label htmlFor="">HouseID:</label>
            <input type="number" name='house_id' placeholder='0' className='form-control rounded' value={data.id} readOnly onChange={handleInput} />
          </div>
          <div className="mb-3">
            <label htmlFor="">Date:</label>
            <input type="date" name='move_in' placeholder='10/10/2026' className='form-control rounded' onChange={handleInput} />
          </div>
          <button type='submit' className='btn btn-info mb-3 w-100'>Apply House</button>
        </form>
      </div>
    </div>
  )
}

export default TenantsApply
