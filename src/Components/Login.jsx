import React, { useContext, useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { Authcontexts } from './Authcontext'

const Login = () => {
  const[field,setfield]=useState({email:"",password:""})
  const[msg,setmsg]=useState("")
  const navigate=useNavigate()
  const{isloggedin}=useContext(Authcontexts)

const handlefields=(e)=>{
setfield({
  ...field,[e.target.name]:e.target.value
})

}

const handlelogin=async()=>{
  if(field.email==="" || field.password===""){
    setmsg("Fill all the fields")
  return  setTimeout(()=>{
      setmsg("")

    },2000)
  }



const loginurl=await fetch("http://localhost:8080/make/login",{
  method:"POST",
headers:{
  "Content-Type":"application/JSON"
},
body:JSON.stringify(field),
credentials:"include"
})
const dataa=await loginurl.json();
if(loginurl.ok && dataa.success){
  return navigate("/home")
  // alert(dataa.message)
// setTimeout(()=>{
//   setmsg("")


// },2000)

}else{

setmsg(dataa.message)
setTimeout(()=>{
  setmsg("")
},2000)

}

}



  useEffect(()=>{
    const clearcookie=async ()=>{
      if(isloggedin){
        try{
 await fetch("http://localhost:8080/make/logout",{
      method:"POST",
      credentials:"include"
    })
    console.log("token cleared as you are on login page")
  }catch(err){
    console.log("error clearning token",err);
  }
}
}
clearcookie()
    },[isloggedin])







const handledelete=()=>{
  navigate("/deleteuser")
}



  return (
    <div className='loginbase'>
      <div className='loginfields'>
        <h1 className='loginheading'>Login user</h1>
    <input type="text" placeholder='email' name='email' value={field.email} onChange={handlefields} className='logininputs'/>
    <input type="password" placeholder='password' name='password' value={field.password} onChange={handlefields} className='logininputs' />
    <button onClick={handlelogin} className='loginbutt'>Login</button>
    <Link to="/register" className='loginlink'>Don't have account make it.</Link>
    <button onClick={handledelete}>Delete user</button>
    <h2 className='loginwarning'>{msg}</h2>
      </div>
    </div>
  )
}

export default Login
