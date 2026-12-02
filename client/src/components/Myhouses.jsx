import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Myhouses = () => {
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
      welcome {name}
      <button className='btn btn-warning' onClick={handleLogout}>Log Out</button>
    </div>
  )
}

export default Myhouses
