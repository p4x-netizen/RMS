import React, { useEffect, useState } from 'react'
import AdminSidebar from './AdminSidebar'
import '../../css/style.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { LineChart } from 'lucide-react';


const Adminpayments = () => {
  axios.defaults.withCredentials = true;
  const [name,setName] = useState('')
  const [payments, setPayments] = useState([])
  const [tenant, setTenant] = useState([])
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
    },[])

    useEffect(()=>{

    axios.get('http://localhost:8080/fetch-payments')
    .then(res=>{
      setPayments(res.data)
    })
    .catch(err=>console.log(err))

    axios.get('http://localhost:8080/fetch')
    .then(res=>{
      setTenant(res.data)
    })
    .catch(err=>console.log(err))

  },[])
  const totaltenants = tenant.length
  const totalpayment = payments.reduce((sum, payment)=>{
    return sum + Number(payment.amount || 0)
  },0)
  return (
    <div className='d-flex align-items-center justify-content-between'>
      <div className='' style={{position: "fixed", top: "0", left: "0"}}>
      <AdminSidebar/>
      </div>
      <div className="rightbar"  style={{marginLeft: '300px'}}>
        <div className="dashboardheader">
        <h1 className='fw-bold fs-1'>Welcome <b className='text-primary'>{name}!</b></h1>
        <p className='fs-3 fw-bold'>Here is what is happening in your properties today!</p>
      </div>
      <div className="cards d-flex align-items-center justify-content-between">
        <div className="card">
          <h1>Total Payments</h1>
          <h3>Ksh {totalpayment}.00</h3>
          <small><LineChart/><span>+{totalpayment} this week</span></small>
        </div>
        <div className='card'>
            <h1>Total Tenants</h1>
            <h3>{totaltenants}</h3>
            <small><LineChart/><span>+{totaltenants} this week</span></small>
        </div>
        <div className="card">
          <h1>Pending</h1>
          <h3>0</h3>
          <small><LineChart/><span> 0 pending payments</span></small>
        </div>
      </div>
      <div className='d-flex align-items-center justify-content-between' style={{marginTop: "30px", marginRight: "60px"}}>
        <h1 className='fw-bold fs-1'>Total Payments</h1>
        <button className='btn btn-success' onClick={()=>{ alert("No pending payments..")}}>Pending</button>
      </div>
      <div className="table">
        <table className='table'>
          <thead>
            <tr>
              <th>#</th>
              <th>Tenant ID</th>
              <th>Total Amount</th>
              <th>Month Paid</th>
              <th>Method</th>
              <th>Payment Date</th>
            </tr>
          </thead>
            {
              payments.map((payment, index)=>(
                <tbody>
                  <tr key={index}>
                    <td>{payment.id}</td>
                    <td>{payment.tenant_id}</td>
                    <td>Ksh. {payment.amount}</td>
                    <td>{payment.month_paid}</td>
                    <td>{payment.method}</td>
                    <td>{new Date(payment.payment_date).toLocaleString('en-GB')}</td>
                  </tr>
                </tbody>
              ))
            }
        </table>
      </div>
      </div>
    </div>
  )
}

export default Adminpayments
