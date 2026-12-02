import React, {useState,useEffect} from 'react'
import AdminSidebar from './AdminSidebar'
import '../../css/style.css'
import axios from 'axios'
import {Home,Building2,CreditCard,User,LineChart} from 'lucide-react'
import CountUp from 'react-countup'
import {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const AdminDashboard = () => {
  const [data,setData] = useState([])
  const [users,setUsers] = useState([])
  const [payments,setPayments] = useState([])
  const [houses,setHouses] = useState([])
  const [name,setName] = useState('')
  const navigate = useNavigate();
  axios.defaults.withCredentials = true;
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
  },[])
  useEffect(()=>{
    axios.get('http://localhost:8080/fetch')
    .then(res=>{
      setData(res.data)
    })
    .catch(err=>console.log(err))

    axios.get('http://localhost:8080/fetch-users')
    .then(res=>{
      setUsers(res.data)
    })
    .catch(err=>console.log(err))

    axios.get('http://localhost:8080/fetch-payments')
    .then(res=>{
      setPayments(res.data)
    })
    .catch(err=>console.log(err))

    axios.get('http://localhost:8080/fetch-houses')
    .then(res=>{
      setHouses(res.data)
    })
    .catch(err=>console.log(err))
  },[])



  const totalusers = users.length;
  const totaltenants = data.length;
  const totalhouses = houses.length;

  const totalrevenue = payments.reduce((sum, payment)=>{
    return sum + Number(payment.amount || 0) 
  },0)

  const occupied = houses.filter(houses => houses.status === 'occupied').length
  return (
    <div className='main d-flex align-items-start justify-content-between'>
      <div>
     <AdminSidebar/>
     </div>
     <div className="rightbar">
      <div className="dashboardheader">
        <h1 className='fw-bold fs-1'>Welcome <b className='text-primary'>{name}!</b></h1>
        <p className='fs-3 fw-bold'>Here is what is happening in your properties today!</p>
      </div>
      <div className="cards d-flex align-items-center justify-content-between">
        <div className='card'>
          <h1><User className='fw-bold fs-1'/><span>Tenants</span></h1>
          <h2>{totaltenants}</h2>
          <small><LineChart/><span>+{totaltenants} this week</span></small>
        </div>
        <div className="card">
          <h1><CreditCard/><span>Payments</span></h1>
          <h2>Ksh {totalrevenue}.00</h2>
          <small><LineChart/><span>+{totalrevenue} this week</span></small>
        </div>
        <div className="card">
          <h1><Home/><span>Houses</span></h1>
          <h2>{totalhouses}</h2>
          <small><LineChart/><span>+{totalhouses} added this month</span></small>
        </div>
        <div className='card'>
          <h1><Building2/><span>Occupied Houses</span></h1>
          <h2>{occupied}</h2>
          <small><LineChart/><span>{occupied} occupied houses this wwek</span></small>
        </div>
      </div>
      <div className="table">
        <div className='d-flex align-items-center justify-content-between' style={{marginTop: "30px", marginRight: "50px"}}>
          <h1 className='fw-bold fs-1'>Recent Progress</h1>
          <Link to="/adminhouses" className="btn btn-success">Add House+</Link>
        </div>
        <h1 className='fw-bold mb-3 fs-1'>All Tenants</h1>
        <table className='table mt-3'>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Phone</th>
              <th>HouseID</th>
              <th>Date Moved In</th>
              <th>Action</th>
            </tr>
          </thead>
          {
            data.map((tenant,index)=>(
              <tbody>
                <tr key={index}>
                  <td>{tenant.tenant_id}</td>
                  <td>{tenant.name}</td>
                  <td>{tenant.phone}</td>
                  <td>{tenant.house_id}</td>
                  <td>{new Date(tenant.move_in).toLocaleDateString('en-GB')}</td>
                  <td>
                    <Link to={`/admindelete/${tenant.tenant_id}`} onClick={()=>{confirm("Do you want to delete this tenant?")}} className='btn btn-danger'>Delete</Link>
                  </td>
                </tr>
              </tbody>
            ))
          }
        </table>
        <div className="housestable mt-4 ">
          <h1 className='fw-bold fs-1'>All Houses</h1>
          <table className='table mt-4'>
            <thead>
              <tr>
                <th>#</th>
                <th>House Number</th>
                <th>Type</th>
                <th>Rent</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            {
              houses.map((houses,index)=>(
                <tbody>
                  <tr>
                    <td>{houses.id}</td>
                    <td>{houses.house_number}</td>
                    <td>{houses.type}</td>
                    <td>Ksh {houses.rent}.00</td>
                    <td>{houses.status}</td>
                    <td className='d-flex gap-3'>
                      <Link to={`/housesedit/${houses.id}`} className='btn btn-warning'>Edit</Link>
                      <Link to={`/housesdelete/${houses.id}`} onClick={()=>{confirm("Do you want to delete this house?")}} className='btn btn-danger'>Delete</Link>
                    </td>
                  </tr>
                </tbody>
              ))
            }
          </table>
        </div>
      </div>
     </div>
    </div>
  )
}

export default AdminDashboard
