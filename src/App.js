import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import Swal from 'sweetalert2'

function App() {


const [studentName, setStudentName] = useState("Anil")

// useEffect(() => {
//   first

//   return () => {
//     second
//   }
// }, [third])
useEffect(()=>{


},[])
 

let myFunction = () => {
 console.log(studentName)
 var data ={
  "data":{
    "name": studentName
  }
 }
//promise chail
 fetch('http://localhost:1337/api/students',{
  method: "POST",
   headers: {
    "Content-Type": "application/json",
    
  },
  body:JSON.stringify(data)
 })
 .then((d)=>{
  console.log(d.status);
  if(d.status ==201){
    Swal.fire({
  title: "Drag me!",
  icon: "success",
  draggable: true
});

  }

 })
 
 .catch((e)=>{})
 .finally((all)=>{})
 
}


  return (
    <div className="App">
      {studentName}
      <form>
        <label>Enter student name:<br />
          <input type="text" value={ studentName } onChange={(e)=>{setStudentName(e.target.value)}} />
        </label><br />
         <input type="button" onClick={ myFunction } name="student name" value= "save student  " />
      </form>
     
    </div>
  );
}

export default App;
