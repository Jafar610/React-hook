import React, {useState} from 'react'

function ObjState() {
    const [car, useCar] = useState({
        CarName: 'Radar',
        Model : 'RD78',
        Color : 'Black',
        Year  : '2018'
    })

    const changeCar = ()=>{
        useCar((prevState)=>{
            return {
                ...prevState,
                CarName: 'Ford',
                Model : 'FD183',
                Color : 'blue',
                Year : '2020'
            }
        })
    }
  return (
    <div>
        <h1>Car Name : {car.CarName}</h1>
        <h2>Model : {car.Model}</h2>
        <h2>Color : {car.Color}</h2>
        <h2>Year : {car.Year}</h2>

        <button onClick={changeCar}>Change Car</button>
    </div>
  )
}

export default ObjState