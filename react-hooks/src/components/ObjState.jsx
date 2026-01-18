import React, {useState} from 'react'

function ObjState() {
    const [Car, setCar] = useState({
        Name : 'Ford',
        Model : 'Model-19',
        Year : '2000',
        color: 'black'
    });

    const UpdateColor = ()=>{
        setCar(prevState =>{
            return{
                ...prevState,
                color: 'Red'
            }
        })
    }
  return (
    <div>
        <h1>Car Name : {Car.Name}</h1>
        <h2>Car Model: {Car.Model}</h2>
        <h2>Year : {Car.Year}</h2>
        <h2>Car Color : {Car.color}</h2>

        <button onClick={UpdateColor}>Change Car Color</button>
    </div>
  )
}

export default ObjState