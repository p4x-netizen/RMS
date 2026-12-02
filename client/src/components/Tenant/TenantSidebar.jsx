import React, { useEffect, useState } from 'react'
import '../../css/style.css'
import {Link} from 'react-router-dom'
import axios from 'axios'
import logo_icon from '../../assets/logo.png'
import {Home,Folder,CreditCard,Settings, Building2} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const TenantSidebar = () => {
 const [data, setData] = useState({})
 const [name, setName] = useState('')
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
  useEffect(()=>{
       axios.get('http://localhost:8080/')
    .then(res=>{
      if(res.data.valid){
        if(res.data.role === 'tenant'){
          setName(res.data.name)
        }
        else{
          setName(res.data.name)
        }
      }
      else{
        navigate('/login')
      }
  })
})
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
        <Link to='/myhouses' className='Link d-flex'><Building2/><span>My Houses</span></Link>
        <Link to='/tenanthouses'  className='Link d-flex '><Home/><span>BrowseHouses</span></Link>
        <Link to='/tenantsapply/0'  className='Link d-flex '><Folder/><span>Get House</span></Link>
        <Link to='/tenantrent/0'  className='Link d-flex '><CreditCard/><span>Pay Rent</span></Link>
        <Link to='/tenantsetting'  className='Link d-flex '><Settings/><span>settings</span></Link>
      </div>
      <div className="footer" style={{marginBottom: "100px"}}>
        <div className=' d-flex gap-3'>
          <h1 className='avatar'>{name ? name[0].toUpperCase() : 'T'}</h1>
          <p className='fw-bold fs-2 text-center'>{name ? name.toUpperCase():'loading...'}</p>
        </div>
        <div style={{marginBottom: "200px"}}>
        <button onClick={handleLogout} className='btn btn-warning' style={{marginTop: "20px", width: "130px"}}>LogOut</button>
      </div>
      </div>
    </div>
  )
}

export default TenantSidebar
