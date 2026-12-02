import React, { useEffect, useState } from 'react'
import '../../css/style.css'
import {Link} from 'react-router-dom'
import axios from 'axios'
import logo_icon from '../../assets/logo.png'
import {Home,Building2,CreditCard,Settings} from 'lucide-react'
import { useNavigate } from 'react-router-dom'


const AdminSidebar = () => {
  const [data, setData] = useState({})
  useEffect(()=>{
    axios.get('http://localhost:8080/collect')
    .then(res=>{
      if(res.data.status === "Success"){
        setData(res.data)
      }
    })
    .catch(err=>console.log(err))
  },[])
  axios.defaults.withCredentials = true;
    const handleLogout = ()=>{
    axios.post('http://localhost:8080/logout')
    .then(res=>{
      navigate('/login')
    })
    .catch(err=>console.log(err))
  }

  const navigate = useNavigate();
  return (
    <div className='sidebar'>
      <div className="logo">
        <img src={logo_icon} alt="logo"  />
      </div>
      <hr />
      <div className="side-links">
        <Link to='/admindashboard'  className='Link d-flex '><Home/><span>Home</span></Link>
        <Link to='/adminpayments' className='Link'><CreditCard/><span>Payments</span></Link>
        <Link to='/adminhouses' className='Link'><Building2/><span>Houses</span></Link>
        <Link to='/adminsettings' className='Link'><Settings/><span>Settings</span></Link>
      </div>
      <div className="footer d-flex gap-3">
        <h1 className='avatar'>{data.name ? data.name[0].toUpperCase() : 'A'}</h1>
        <div>
          <p>{data.name ? data.name.toUpperCase():'loading...'}</p>
          <small>{data.role || ''}</small>
        </div>
      </div>
      <div>
        <button onClick={handleLogout} className='btn btn-warning' style={{marginTop: "20px", width: "130px"}}>LogOut</button>
      </div>
    </div>
  )
}

export default AdminSidebar
