import React from "react";
function PropsFunctionalComponent(props){
    return(
        <>
        <p>Name:{props.name}</p>
        <p>Age:{props.age}</p>
        <p>Place:{props.place}</p>
        </>

    )
}
export default PropsFunctionalComponent;