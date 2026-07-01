import React from 'react'
import { useState } from 'react';


const Attend = (props) => {


    const [toggle, settoggle] = useState(true)

    const handlecheck = () => {
        if (toggle) {
            props.markPresent()
        }
        else{
            props.markAbsent()
        }
        settoggle(!toggle)
    }
    return (
        <>
            <div className="student-list">
                <div className={toggle ? 'student-card2' : 'student-card'}>
                    <div className={toggle ? 'student-info2' : 'student-info'}>
                        <h2>{props.name}</h2>
                        <h3>{props.roll}</h3>
                        <p>{toggle ? 'Absent' : 'Present'}</p>
                    </div>
                    <button onClick={() => {
                        handlecheck();
                    }}>
                        Mark {toggle ? 'Present' : 'Absent'}
                    </button>
                </div>
            </div>

        </>
    );
}

export default Attend
