import React, { useState } from "react";

function EventonSubmitCheckbox() {
  const [skills, setSkills] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()
    alert("Selected Skills: " + skills)
  }

  return (
    <>
    <form onSubmit={handleSubmit}>
      <h3>Select Skills</h3>

      <input type="checkbox" value="Java"
        onChange={(event)=> setSkills(event.target.value)}
      />Java

      <input type="checkbox" value="React"
        onChange={(event)=> setSkills(event.target.value)}
      />SpringBoot

      <button type="submit">Submit</button>
    </form>
    </>
    
  )
}

export default EventonSubmitCheckbox