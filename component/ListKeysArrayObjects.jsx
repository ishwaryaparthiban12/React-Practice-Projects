import React,{useState} from "react";
const ListKeyArrayofObjects=()=>{
    // const employees=[
    //     {id:1,name:"Ishwarya",Department:"Pedatrician",Salary:160000},
    //     {id:2,name:"Pranitha",Department:"Cardiologist",Salary:260000},
    //     {id:3,name:"Prithvi",Department:"Neurosurgeon",Salary:360000},
    //     {id:4,name:"Vengadesan",Department:"Laproscopic surgeon",Salary:600000},
    //     {id:5,name:"Darshan",Department:"Nephrologist",Salary:380000},
    //     {id:6,name:"Bharathi",Department:"Gynacologist",Salary:360000}
    // ]

    const [employees,setEmployees]=useState([
        {id:1,name:"Ishwarya",Department:"Pedatrician",Salary:160000},
        {id:2,name:"Pranitha",Department:"Cardiologist",Salary:260000},
        {id:3,name:"Prithvi",Department:"Neurosurgeon",Salary:360000},
        {id:4,name:"Vengadesan",Department:"surgeon",Salary:600000},
        {id:5,name:"Darshan",Department:"Nephrologist",Salary:380000},
        {id:6,name:"Bharathi",Department:"Gynacologist",Salary:360000}
    ])
    return(
        <>
        <h1>Employee List</h1>
        {
            employees.map((emp)=>(
                <div key={emp.id}>
                    <p>Name : {emp.name} --Department: {emp.Department} Salary : {emp.Salary}</p>
                </div>
            ))
        }

        <ul>
            {
            employees.map((emp)=>(
                <li key={emp.id}>
                    <p>Name : {emp.name} --Department: {emp.Department} Salary : {emp.Salary}</p>
                </li>
            ))
        }
        </ul>

         <ol>
            {
            employees.map((emp)=>(
                <li key={emp.id}>
                    <p>Name : {emp.name} --Department: {emp.Department} Salary : {emp.Salary}</p>
                </li>
            ))
        }
        </ol>

        <select>
            {
            employees.map((emp)=>(
                <option key={emp.id}>
                    <p>Name : {emp.name} --Department: {emp.Department} Salary : {emp.Salary}</p>
                </option>
            ))
        }
        </select>


        <table>
            {
            employees.map((emp)=>(
                <tr key={emp.id}>
                    <th>Name : {emp.name}</th>
                    <th> Department: {emp.Department}</th>
                    <th> Salary : {emp.Salary}</th>
                </tr>
            ))
        }
        </table>
        </>
    )
}
export default ListKeyArrayofObjects;