import React, { useState } from 'react'

const Documentdelete = () => {
    const[id,setid]=useState("")

const handledelete=async()=>{
try{
    const deleteurl=await fetch(`http://localhost:8080/files/remove/${id}`,{
    method:"DELETE",
    credentials:"include"

    });
    const data=await deleteurl.json()
if(deleteurl.ok && data.success){
    alert("Document deleted successfully")
    setid("")
}else{
    alert(data.message)
}

}catch{
    console.error("error deleting document:",err);
}

};
  return (
    <div className='deletedocdiv'>
        <h1>Delete documents</h1>
     <input type="text" placeholder='Document ID' value={id} onChange={(e)=>setid(e.target.value)} className='deleteinput' />
     <button onClick={handledelete} className='deletedocsbutt'>Delete</button>
    </div>
  )
}

export default Documentdelete
