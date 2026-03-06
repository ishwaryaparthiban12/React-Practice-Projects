import React, { useState } from "react";

function EventonClick() {

    const [price, setPrice] = useState(1000)

    const handleClick=()=>{
        setPrice(price+300)
    }

    const handleDelete=()=>{
        setPrice(0)
    }

    return (
        <>
            <h2>Price : {price}</h2>
            <p>
                {/* <button onClick={() => setPrice(price + 300)}>Add More Items</button>
                <button onClick={()=>setPrice(0)}>Remove Items</button> */}
 
                <button onClick={() => setPrice(price + 300)}>Add More Items</button>
                <button onClick={()=>setPrice(0)}>Remove Items</button> 
            </p>
        </>
    )

}
export default EventonClick;