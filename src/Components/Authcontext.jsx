import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
export const Authcontexts=createContext();
const AuthProvider  = ({children}) => {
    const[isloggedin,setisloggedin]=useState(false)
    const[loading,setloading]=useState(true)
    const[username,setusername]=useState(null)

useEffect(()=>{
    const authcheck=async()=>{
        try{
    
    const authurl=await fetch("http://localhost:8080/make/auth",{
        method:"GET",
        credentials:"include"
    })
    const data=await authurl.json()
    if(authurl.ok && data.success){
        setisloggedin(true);
        setusername(data.username)
    }else{
        setisloggedin(false)
    }
    }catch(err){
    
    setisloggedin(false)
    
    }finally{
        setloading(false)
    }
    }
    
authcheck();
},[])


  return (
    
<Authcontexts.Provider value={{isloggedin,loading,username}}>{children}</Authcontexts.Provider>    
   
  )
}

export default AuthProvider ;
