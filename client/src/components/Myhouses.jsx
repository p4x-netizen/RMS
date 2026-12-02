import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import '../css/style.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import TenantSidebar from './Tenant/TenantSidebar'
import { Home } from 'lucide-react'
import {Link} from 'react-router-dom'

const Myhouses = () => {
  const [houses,setHouses] = useState([])
  const [name,setName] = useState('')
  const navigate = useNavigate();
  axios.defaults.withCredentials = true;
  useEffect(()=>{
    axios.get('http://localhost:8080/')
    .then(res=>{
      if(res.data.valid){
          setName(res.data.name)
          return axios.get('http://localhost:8080/properties')
      }
      else{
        navigate('/login')
      }
    })
    .then(res=>{
      setHouses(res.data)
    })
    .catch(err=>{
      console.log(err)
    })
  },[])
  const handleLogout = () =>{
    axios.post('http://localhost:8080/logout')
    .then(res=>{
      navigate('/login')
    })
    .catch(err=>console.log(err))
  }
  return (
    <div>
      <div style={{position: "fixed", top: "0px", left: "0px"}}>
      <TenantSidebar/>
      </div>
      <div className='rightbar' style={{width: "", marginLeft: "350px", flex: "wrap"}}>
      <div className="myhouses" style={{marginLeft: "0px", marginRight: "50px", marginTop: "50px", background: "#2d0a1e", color: "#fff3e6", padding: "20px 20px", borderRadius: "18px"}}>
        <h1 className='fw-bold fs-1'>Welcome <b className='text-primary'>{name}!</b></h1>
        <p className='fs-3 fw-bold'>Here is your properties {name}!</p>
      </div>
      <div className="properties">
        <div className='mb-3'>
          <h1 className='fw-bold fs-1'><span>Properties</span></h1>
        </div>
        <div className='cards' style={{display: "grid", gridTemplateColumns: "repeat(4, 1fr)"}}>
          {
            houses.map((house, index)=>(
              <div className="card">
                <h1>{house.name}</h1>
                <h2>Tel: {house.phone}</h2>
                <h3>House #{house.house_number}</h3>
                <h3>Ksh {house.rent}.00 monthly</h3>
                <h3>Type: {house.type}</h3>
                <small>Date: {new Date(house.move_in).toLocaleString("en-GB")}</small>
                <Link to={`/tenantrent/${house.tenant_id}`} className="btn btn-success w-100">Pay Rent</Link> 
              </div>
            ))
          
} 
        </div>
      </div>
      </div>
      </div>
  )
}

export default Myhouses
