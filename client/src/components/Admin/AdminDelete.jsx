import React from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react';

const AdminDelete = () => {
  const {id}= useParams();
  const navigate = useNavigate();
useEffect(()=>{
  axios.delete('http://localhost:8080/tenantdelete/' +id)
  .then(res=>{
      navigate('/admindashboard')
  })
  .catch(err=>console.log(err))
},[id])
  return (
    <div>
      <h1>Deleting</h1>
    </div>
  )
}

export default AdminDelete
