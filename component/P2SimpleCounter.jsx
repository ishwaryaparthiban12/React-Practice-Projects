import React ,{useState} from "react";
function P2SimpleCounter(){
    const [count,setCount]=useState(0);

    return(
        <>
        <h1>Counter App-Functional Component</h1>
        <h3>Count Value - {count}</h3>

        <p>
            <button onClick={()=>setCount(count+1)}>Increase</button>
            <button onClick={()=>setCount(count-1)}>Decrease</button>
            <button onClick={()=>setCount(0)}>Reset</button>
        </p>
        </>


    )
} 
export default P2SimpleCounter;