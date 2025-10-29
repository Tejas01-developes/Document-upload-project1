import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

const Viewdocuments = () => {
    const[docs,setviewdocs]=useState([])
    const navigate=useNavigate()

useEffect(()=>{
const fetchdocs=async()=>{
try{
const viewurl=await fetch("http://localhost:8080/files/documents",{
method:"GET",
credentials:"include",
})
const data=await viewurl.json();
if(viewurl.ok && data.success){
 return  setviewdocs(data.documents);
}else{
    alert(data.message)
}
}catch(err){
console.error("error fetching docs",err);
}

}

fetchdocs();
},[])



const handleview=async(doc)=>{
    const viewurl=await fetch(`http://localhost:8080/files/view/${doc.id}`,{
      method:"GET",
      credentials:"include",
    })
const blob=await viewurl.blob();
const url=URL.createObjectURL(blob)
window.open(url,"_blank")
};


const handledelete=()=>{
  navigate("/deletedoc")
}








  return (
    <div className='viewgroupdiv'>
      <h1 className='viewhead'>your documents</h1>
      <button onClick={handledelete} className='deletedocbutt'>Delete document</button>

<hr />
{
docs.length===0 ?(
    <p>No documents uploaded yet</p>
):(
    <ul>
        {docs.map((doc)=>(
<div>

<li key={doc.id}><strong>{doc.id}</strong></li>

<li key={doc.id}><strong>{doc.username}</strong></li>
<li key={doc.id}>
<strong>{doc.filename}</strong>
</li>

<button onClick={()=>handleview(doc)} className='viewbut'>View</button>

</div>


        ))}
    </ul>
)
}


    </div>
  )
}

export default Viewdocuments
