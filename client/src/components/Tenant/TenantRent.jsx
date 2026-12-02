import React, { useEffect, useState } from 'react'
import TenantSidebar from './TenantSidebar'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const TenantRent = () => {
  const {id} = useParams();
  const [pay,setPay] = useState({})
  const [values,setValues] = useState({
    tenant_id: "",
    amount: "",
    month_paid: "",
    method: "",
    payment_date: ""

  })
  const navigate = useNavigate();
  const handleInput = (e)=>{
    setValues(prev=>({...prev,[e.target.name]:e.target.value}))
  }
  useEffect(()=>{
    axios.get('http://localhost:8080/pay/' +id)
    .then(res=>{
      const data = res.data[0];
        setPay(data)
        setValues(prev=> ({...prev,
          tenant_id: data.tenant_id,
          amount: data.rent
        }))
    })
    .catch(err=>console.log(err))
  },[id])

  const handleSubmit = (e)=>{
    e.preventDefault();
    console.log(values)
    axios.post('http://localhost:8080/pay', values)
    .then(res=>{
      navigate('/myhouses')
    })
    .catch(err=>console.log(err))
  }

  return (
    <div className='d-flex align-items-center justify-content-center'>
      <div className='' style={{position: "fixed", top: "0px", left: "0px"}}>
      <TenantSidebar/>
      </div>
      <div className="container" style={{marginTop: "70px", background: '#2d0a1e', padding: '30px', borderRadius: '15px',color: "#fff3e6"}}>
        <form action="" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="">Tenant ID</label>
            <input type="number" placeholder='0' readOnly className='form-control rounded' value={values.tenant_id} name='tenant_id' onChange={handleInput}/>
          </div>
          <div className="mb-3">
            <label htmlFor="">Rent</label>
            <input type="number" placeholder='Ksh 1,000' name='amount' readOnly value={values.amount} className='form-control rounded' onChange={handleInput}/>
          </div>
          <div className="mb-3">
            <label htmlFor="">Month Paid</label>
            <input type="text" placeholder='January' name='month_paid' className='form-control rounded' onChange={handleInput}/>
          </div>
          <div className="mb-3">
            <label htmlFor="">Method:</label>
            <select name="method" className='form-control rounded' onChange={handleInput} id="">
              <option value="">Select Payment method</option>
              <option value="M-Pesa">M-Pesa</option>
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="">Payment Date</label>
            <input type="date" name='payment_date' placeholder='' className='form-control rounded' onChange={handleInput}/>
          </div>
          <button type='submit' className='btn btn-success w-100'> Pay Rent</button>
        </form>
      </div>
    </div>
  )
}

export default TenantRent
