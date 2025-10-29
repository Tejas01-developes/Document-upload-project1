import React, { useEffect, useState } from 'react'
import Account from './Components/Account'
import Login from './Components/Login'
import {BrowserRouter , Route, Router, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Auth from './Components/Auth'
import Viewdocuments from './Components/Viewdocuments'
import Documentdelete from './Components/Documentdelete'
import Deleteuser from './Components/Deleteuser'
const App = () => {

   
  return (

<Routes>

<Route path='/register' element={<Account/>}/>
<Route path='/' element={<Login/>}/>
<Route path='/deleteuser' element={<Deleteuser/>}/>


<Route path='/home' element={
<Auth><Home/></Auth>

}/>



<Route path='/userdocs' element={
  <Auth><Viewdocuments/></Auth>
}></Route>



<Route path='/deletedoc' element={
  <Auth><Documentdelete/></Auth>
}></Route>




</Routes>

  )
}

export default App
