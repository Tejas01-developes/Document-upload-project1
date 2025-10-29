import React, { useState } from 'react'

const Deleteuser = () => {
  const[id,setid]=useState("")

const deleteuser=async()=>{
  const deleteurl=await fetch("http://localhost:8080/make/delete",{
    method:"DELETE",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({id})
  })
  const data=await deleteurl.json();
if(deleteurl.ok && data.success){
  alert(data.message)
  setid("")
}
alert(data.message)

}


  return (
    <div>
      <h1>Delete Account</h1>
      <input type="text" placeholder='User id' onChange={(e)=>setid(e.target.value)} value={id}/>
      <button onClick={deleteuser}>Delete</button>
    </div>
  )
}

export default Deleteuser
