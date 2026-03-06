import React from "react";
class P1SimpleCounter extends React.Component{
    constructor(){
        super();
        this.state={
            count:0
        }
    }
    increase=()=>{
        this.setState({count: this.state.count+1})
    }
    decrease=()=>{
        this.setState({count: this.state.count-1})
    }
    reset=()=>{
        this.setState({count: 0})
    }
    render(){
        return(
            <>
            <h1>Counter App:Class Component</h1>
            <h3>Counter Value:{this.state.count}</h3>
            <p>
                <button onClick={this.increase}>Increase</button>
                <button onClick={this.decrease}>Decrease</button>
                <button onClick={this.reset}>Reset</button>
            </p>
            </>
        )
}
}
export default P1SimpleCounter;