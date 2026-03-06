import React from "react";
class StateClassComponent extends React.Component{
    constructor(){
        super();
        this.state={
            message:"Welcome to Disney World"
        }
    }
    handleClick=()=>{
        this.setState({message:"Thanks you..Visit Again!!!"})
    }
    render(){
        return(
            <>
            <h3>State Class Component</h3>
            <p>State Value-{this.state.message}</p>
            <button onClick={this.handleClick}>Click</button>
            </>
        )
    }
}
export default StateClassComponent