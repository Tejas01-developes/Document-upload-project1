import React from 'react'
import { useContext } from 'react'
import { Navigate } from 'react-router'
import {Authcontexts} from './Authcontext'

const Auth = ({children}) => {
const{isloggedin,loading}=useContext(Authcontexts);

if(loading){
  return <p>Loading...</p>
}
if(!isloggedin){
  return<Navigate to="/"/>
}
return children;

  
}

export default Auth
