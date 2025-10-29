import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'

const Account = () => {
const[data,setdata]=useState({username:"",email:"",password:""})
const navigate=useNavigate()
const handlechange=(e)=>{
setdata({
    ...data,[e.target.name]:e.target.value
})
}
const[message,setmessage]=useState()
const handleadd=async()=>{
    if(data.username==="" || data.email==="" || data.password===""){
         setmessage("Fill all the fields")
         return setTimeout(()=>{
           return setmessage("")
        },2000)
       
    }

    const registerurl=await fetch("http://localhost:8080/make/register",{
        method:"POST",
        headers:{
            "Content-Type":"application/JSON"
        },
        body: JSON.stringify(data)
    })
    const dataa=await registerurl.json();
    if(registerurl.ok && dataa.success){
    
        alert("account created succesfuly" || dataa.message)
        // setTimeout( ()=>{setmessage("")},2000)
        navigate("/")
        return
        // setmessage("account created succesfuly")
    }else{
        setmessage("failed")
        setTimeout(()=>{
            return setmessage("")
        },2000)
    }

console.log(data)

setdata({username:"",email:"",password:""})

}


  return (
    <div className='parentt'>
            <div className='inputs'>
                <h1 className='newaccount'>New Account</h1>
    <input type="text" placeholder='Username' name='username' value={data.username} onChange={handlechange}  className='fields'/>  
    <input type="text" placeholder='email' name='email' value={data.email} onChange={handlechange} className='fields' />  
    <input type="password" placeholder='Password' name='password' value={data.password} onChange={handlechange} className='fields' />  
    {/* <select>
        <option value="USER">USER</option>
        <option value="ADMIN">ADMIN</option>
    </select> */}
    <button onClick={()=>handleadd()} className='subbutt'>Make Account</button>
    <Link to="/">Already have account?</Link>
<h2>{message}</h2>
    </div>
    </div>

  )
}

export default Account
