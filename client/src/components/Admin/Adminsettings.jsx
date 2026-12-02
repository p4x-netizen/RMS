import React, { useEffect, useState } from 'react'
import AdminSidebar from './AdminSidebar'
import profile_icon from '../../assets/man2.png'
import axios from 'axios'
import { Bell,Shield,CloudAlert } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'



const AdminSettings = () => {
  const navigate = useNavigate();
const [data,SetData] = useState([])
  useEffect(()=>{
  axios.get('http://localhost:8080/')
  .then(res=>{
  if(res.data.valid){
    SetData(res.data)
  }
  })
  .catch(err=>console.log(err))
  
  }
,[])

  axios.defaults.withCredentials = true;
    const handleLogout = ()=>{
    axios.post('http://localhost:8080/logout')
    .then(res=>{
      navigate('/login')
    })
    .catch(err=>console.log(err))
  }

  return (
    <div className='d-flex align-items-center justify-content-between'>
      <div style={{ position: "fixed", top: "0px", left: "0px"}}>
      <AdminSidebar/>
      </div>
      <div className='container' style={{marginTop: "70px", padding: "40px 40px", background: "#fff3e6", borderRadius: "30px"}}>
        <div className="settingheader">
          <h1 style={{color: "#2d0a1e", }} className='fw-bold fs-1'>Settings</h1>
          <p className='fw-bold fs-3'>Manage your kejapay account and preferences.</p>
        </div>
          <div className="profile" style={{background: "#2d0a1e", padding: "20px 20px", borderRadius: "20px"}}>
              <h1 className='fw-bold fs-1' style={{color: "#fff3e6"}}>Profile</h1>
                <div className='d-flex align-items-center gap-3'>
                  <img src={profile_icon} alt="" style={{width: "55px", height: "55px", borderRadius: "50%"}}/>
                  <div className='mt-3'>
                    <h1 style={{color: "#fff3e6"}} className='fw-bold'>{data.name}</h1>
                    <p style={{color: "#fff3e6"}} className='fw-bold'>{data.role}</p>
                  </div>
                </div>
          </div>
          <div className='mt-3 d-flex align-items-center gap-3' style={{background: "#2d0a1e", padding: "20px 20px", borderRadius: "20px"}}>
              <div>
                <h1 className='fw-bold fs-1 text-center align-items-center justify-content-center' style={{background: "#fff3e6", width: "50px", height: "50px", borderRadius: "50%"}}><Bell/></h1>
              </div>
              <div>
                <h1 className='fw-bold fs-3' style={{color: "#fff3e6"}}>Notifications</h1>
                <p className='fw-bold fs-4' style={{color: "#fff3e6"}}>Receive email and push notifications about your payments</p>
              </div>
          </div>
           <div className='mt-3 d-flex align-items-center gap-3' style={{background: "#2d0a1e", padding: "20px 20px", borderRadius: "20px"}}>
              <div>
                <h1 className='fw-bold fs-1 text-center align-items-center justify-content-center' style={{background: "#fff3e6", width: "50px", height: "50px", borderRadius: "50%"}}><Shield/></h1>
              </div>
              <div>
                <h1 className='fw-bold fs-3' style={{color: "#fff3e6"}}>Security</h1>
                <p className='fw-bold fs-4' style={{color: "#fff3e6"}}>Password.Two-factor authentication</p>
              </div>
          </div>
           <div className='mt-3 d-flex align-items-center gap-3' style={{background: "#2d0a1e", padding: "20px 20px", borderRadius: "20px"}}>
              <div>
                <h1 className='fw-bold fs-1 text-center align-items-center justify-content-center' style={{background: "#fff3e6", width: "50px", height: "50px", borderRadius: "50%"}}><CloudAlert/></h1>
              </div>
              <div>
                <h1 className='fw-bold fs-3' style={{color: "#fff3e6"}}>Support</h1>
                <p className='fw-bold fs-4' style={{color: "#fff3e6"}}>Contact: 0796884110 or Email: hussein604@gmail.com</p>
              </div>
          </div>
          <div className='mt-3'>
            <button className='btn btn-warning' onClick={handleLogout}>Log Out</button>
          </div>
      </div>
    </div>
  )
}

export default AdminSettings

