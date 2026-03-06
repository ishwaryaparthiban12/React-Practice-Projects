import React,{useState} from "react";
function StateFunctionalComponent(){
    const[msg,setMSG]=useState("Welcome to GT Holidays")

    return(
        <>
        <p>MSG-{msg}</p>
        <button onClick={()=>setMSG("Thank you  for choosing us!!!")}>Click</button>
        </>
    )

}
export default StateFunctionalComponent