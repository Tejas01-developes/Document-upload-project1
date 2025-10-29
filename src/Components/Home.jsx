import React, { useEffect, useState } from 'react'
import { useRef } from 'react'
import { data, useNavigate } from 'react-router'

const Home = () => {

const[files,setfiles]=useState(null)
const[docs,setdocs]=useState([])

const navigate=useNavigate()

// useEffect(()=>{
//     const cookiestring=document.cookie || "";
//     const hashtoken=cookiestring.split(';').some(cookie=>cookie.trim().startsWith('tokens='))

// if(!hashtoken){
//     alert("Login first to access page")
//     navigate("/")
// }

// },[])






const handlechange=(e)=>{

    setfiles(e.target.files[0]);
}

const handleupload=async()=>{
if(!files){
    alert("choose file first")
    return
}
const formData=new FormData()
formData.append("file",files)

try{

const uploadapi=await fetch("http://localhost:8080/files/upload",{
    method:"POST",
    body:formData,
    credentials:"include"
});
const result=await uploadapi.json();
if(uploadapi.ok && result.success){
alert("Document uploaded succesfully")
setdocs((prev)=>[...prev,result.docs])
setfiles(null)
}else{
    alert(result.message || "upload failed")
}

}catch(err){
    console.error("error uploading",err);
    alert("server error")
}



}

const handleview=(doc)=>{
    const viewurl=`http://localhost:8080/files/view/${doc.id}`
window.open(viewurl,"_blank")
};

const handleviewdocuments=()=>{
navigate("/userdocs")


}


const logouthandle=async()=>{
    try{
const logouturl=await fetch("http://localhost:8080/make/logout",{
    method:"POST",
    credentials:"include"
})
const data=await logouturl.json()

if(data.success){
    navigate("/")
}else{
    alert("some error")
}
    }catch(err){
        console.log("logout error",err)
    }
}



  return (
    
 <div className='groupdiv'>
    <h1 className='homehead'>Upload documents</h1> <button onClick={logouthandle} className='logoutbut'>Logout</button>
    
    <hr />
<input type="file" onChange={handlechange} className='uploadfile' />
<button onClick={handleupload} className='uploadbut'>Upload</button>

<div>
<button onClick={handleviewdocuments} className='viewbut'>View Documents</button>


</div>



<hr />

<h3>Uploaded documents</h3>

    {
docs.length===0?(
    <h3>No document uploaded</h3>
):(
    docs.map((doc)=>(
        <div key={doc.id}>

<p><strong>Document ID:-</strong>{doc.id}</p>
<p><strong>Uploaded by:-</strong>{doc.username}</p>
<p><strong>File name:-</strong>{doc.filename}</p>
<button onClick={()=>handleview(doc)} className='viewbut'>View</button>




        </div>
    ))
)




    }




 </div> 
)
};
export default Home
