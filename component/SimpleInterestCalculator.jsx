import React, {useState} from "react";

export default function SimpleInterestCalculator(){
    const [principle, setPrinciple]=useState("")
    const [rate, setRate]=useState("")
    const [time, setTime]=useState("")
    const [simpleinterest, setInterest]=useState("")
    const [amount,setAmount]=useState("")

    const calculateInterest=()=>{
        const si=(principle*rate*time)/100
        setInterest(si)
        const a=amount+principle
        setAmount(a)
    }

    return(
        <>
        <div className="container">
            <h1>SimpleInterest Calculator </h1>

            <input type="number" placeholder="Principle" 
            value={principle} onChange={(e)=>setPrinciple(e.target.value)}/>

            <input type="number" placeholder="Rate of Interest"
            value={rate} onChange={(e)=>setRate(e.target.value)}/>

            <input type="number" placeholder="Time (Years)" 
            value={time} onChange={(e)=>setTime(e.target.value)}/>

            <button onClick={calculateInterest}>Calculate</button>

            <h4>Simple Interest :₹{simpleinterest}</h4>
            <h4>Amount:₹{amount}</h4>
        </div>
        </>
    )

}