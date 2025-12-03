import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Monday() {

  let [formData,setFormData] = useState({
    username: "",
    password: ""
  })
  let navigate = useNavigate();

  function forSubmit(e) {
    e.preventDefault()
    navigate('/yeah', {state: formData})
  }

  console.log(formData)
  let handleChange = (shedrack)=>{
    setFormData({...formData,[shedrack.target.name]: shedrack.target.value});
  }

  return (
    <div className='h-screen grid place-items-center bg-[#171616] content-center gap-5'>
     <h1 className='text-white text-3xl font-bold '>Login</h1>
     <form onSubmit={forSubmit} className='text-white flex flex-col gap-5'>
      <label className='flex flex-col gap-3'>
        Username:
        <input type="text" name='username' onChange={handleChange} className='font-bold w-[320px] border-2 border-white ml-2.5 p-3' />
      </label>
      <label className='flex flex-col gap-3'>
        Password:
        <input type="text" name='password' onChange={handleChange} className='font-bold border-2 border-white ml-2.5 p-3' />
      </label>
      <button className='bg-white text-black font-bold p-3'>Submit</button>
     </form>
    </div>
  )
}

export default Monday