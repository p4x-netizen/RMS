import React from 'react'
import { useEffect } from 'react';
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const HousesDelete = () => {
  const{id} = useParams();
  const navigate = useNavigate();
  useEffect(()=>{
    axios.delete('http://localhost:8080/housedelete/' +id)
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

export default HousesDelete
