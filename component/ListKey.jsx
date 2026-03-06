import React,{useState} from "react";
function ListKey(){
    // const students=["Ishwarya","Prithvi","Pranitha","Vengadesan"]
    const [students,setStudents]=useState["Ishwarya","Prithvi","Pranitha","Vengadesan"]
    return(
        <>
        <h1>Students List</h1>
        <ul>
            {
                students.map((name,index)=>
                    <li key={index}>{name}</li>

                )
            }
        </ul>

        <ol>
            {
                students.map((name,index)=>
                    <li key={index}>{name}</li>)
            }
        </ol>

        <select>
            {
                students.map((name,index)=>
                <option key={index}>{name}</option>)
            }
        </select>

        <table>
            {
                students.map((name,index)=>
                <tr key={index}><td>{name}</td></tr>)
            }
        </table>
        </>
    )

}
export default ListKey;
