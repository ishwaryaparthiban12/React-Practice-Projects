import React from "react";
class PropsClassComponent extends React.Component{
    render(){
        return(
            <>
            <p>Name:{this.props.name}</p>
            <p>Age:{this.props.age}</p>
            <p>Skills:{this.props.Skills}</p>
            </>
        )
    }


}
export default PropsClassComponent;