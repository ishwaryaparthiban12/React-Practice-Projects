import React, { useState } from "react";

function EventonSubmitRadio() {
  const [gender, setGender] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()  
    alert("Selected Gender: " + gender)
  }

  return (
    <>
    <form onSubmit={handleSubmit}>
      <h3>Select Gender</h3>

      <input type="radio" value="Male" 
        onChange={(event) => setGender(event.target.value)}
      />
      Male 

      <input type="radio" value="Female" 
        onChange={(event) => setGender(event.target.value)}
      />
      Female
      <button type="submit">Submit</button>
    </form>
    </>
    
  )
}

export default EventonSubmitRadio;