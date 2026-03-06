import React from "react";

export default function CSSJSObjectCSS(){
    const topicsStyle={
        color: "blue",
        backgroundColor: "beige",
        padding: "10px",
        margin: "20px",
        textAlign: "center",
        fontSize: "bolder"

    }
    
    return(
        <>
        <h1>JavaSCript Object CSS</h1>
        <p style={topicsStyle}>HTML</p>
        <p style={topicsStyle}>CSS</p>
        <p style={topicsStyle}>CSS</p>
        <p style={topicsStyle}>CSS</p>
        
        </>
    )
}