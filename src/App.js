import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {


const [studentName, setStudentName] = useState("")


let myFunction = () => {
 console.log(studentName)
}


  return (
    <div className="App">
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
