import React,{useState} from "react";
function EventonSumbit(){

    const [email, setEmail]=useState("")

    const handleSubmit=(event)=>{
        event.preventDefault()
        alert("Email Registered : "+email)
    }

    return(
        <>
        <form onSubmit={handleSubmit}>

            <input type="email" placeholder="Enter Email" 
            onChange={(event)=> setEmail(event.target.value)}
            /> 
            

            <button type="submit">Submit</button>

        </form>
        </>
    )
}
export default EventonSumbit;