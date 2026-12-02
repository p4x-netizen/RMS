import React, { useEffect, useState } from 'react'
import TenantSidebar from './TenantSidebar'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

const TenantHouses = () => {
  const [data,setData] = useState([])
  const [name,setName] = useState('')
  const navigate = useNavigate();
  useEffect(()=>{
    axios.get('http://localhost:8080/')
    .then(res=>{
      if(res.data.valid){
          setName(res.data.name)
      }
      else{
          navigate('/login')
      }
    })
  })
  useEffect(()=>{
    axios.get('http://localhost:8080/fetch-houses')
    .then(res=>{
      setData(res.data)
    })
    .catch(err=>console.log(err))
  })
  return (
    <div>
      <div style={{position: "fixed", top: "0", left: "0"}}>
      <TenantSidebar/>
      </div>
      <div className="house" style={{width: "", marginLeft: "350px", flex: "wrap"}}>
         <div className="tenatheader"  style={{marginLeft: "0px", marginRight: "50px", marginTop: "50px", background: "#2d0a1e", color: "#fff3e6", padding: "20px 20px", borderRadius: "18px"}}>
        <h1 className='fw-bold fs-1'>Welcome <b className='text-primary'>{name}!</b></h1>
        <p className='fs-3 fw-bold'>Browse and see the latest houses with latest designs!</p>
      </div>
        <div className='mt-4 d-flex align-items-center justify-content-between m-4' style={{marginRight: "50px"}}>
          <h1 className='fw-bold fs-1'>Get the latest Houses</h1>
          <button className='btn btn-success' style={{marginRight: "30px"}}>View all</button>
        </div>
      <div className="cards d-grid align-items-center justify-content-between" style={{marginLeft: "px", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px"}}>
        {
        data.map((data, index)=>(
        <div className="card" key={index}>
          <h1>House #{data.house_number}</h1>
          <h3>{data.type}</h3>
          <p>Rent Ksh {data.rent}.00</p>
          <button className='w-50 align-items-center justify-content-center p-2 fw-bold' style={{background: "#fff3e6", borderRadius: "20px", color: "#2d0a1e", cursor: "not-allowed"}}>{data.status}</button>
          {
            data.status?.toLowerCase() === "occupied" ? ( <button disabled className='btn btn-secondary mt-4 w-100' style={{cursor: "not-allowed"}}>occupied</button>) : (<Link to={`/tenantsapply/${data.id}`} className='btn btn-success mt-4 w-100'>Get House</Link>)
          }
        </div>
        ))
}
      </div>
      </div>
    </div>
  )
}

export default TenantHouses
