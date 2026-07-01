import React from 'react'
import Attend from './componets/Attend'
import students from './componets/student-info'
import { useState } from 'react';

function App() {
  let standardstate = true;
  const [present, setPresent] = useState(0);
  const [absent, setAbsent] = useState(0);
 


  const markPresent = () => {
    setPresent(present + 1);
    
    if (absent === 0) {
      return;
    }
    setAbsent(absent - 1);
  }
  const markAbsent = () => {
    setAbsent(absent + 1);
    if (present === 0) {
      return;
    }
    setPresent(present - 1);
    

  }
  return (
    <>
      <div className="container">
        <div className="attendance-box">
          <h1 className="heading">
            Student Attendance
          </h1>
          <div className="summary">

            <div className="present-box">
              <h2>Present</h2>
              <p>{present}</p>
            </div>
            <div className="absent-box">
              <h2>Absent</h2>
              <p>{absent}</p>
            </div>
            <div className="total-box">
              <h3>Total</h3>
              <p>30</p>
            </div>
          </div>

          {students.map((attend) => {
            return <Attend key={attend.id} name={attend.name} roll={attend.roll} markAbsent={markAbsent} markPresent={markPresent} />
          }
          )}
        </div>
      </div>


    </>
  )
}

export default App