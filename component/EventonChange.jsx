import React,{useState} from "react";
function EventonChange(){

    const [name, setName]=useState("")

    const handleChange=(event)=>{
        setName(event.target.value)
    }
    return(
        <>
        {/* <input  type="text" placeholder="Enter Your Name" onChange={(event)=>setName(event.target.value)}
        /> */}

        <input type="text" placeholder="Enter Your Name" onChange={handleChange}/>

        <h2>Welcome {name}</h2>
        </>
    )

}
export default EventonChange;