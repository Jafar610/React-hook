import React, { useContext } from 'react'
import { MyContext } from '../App'

function UseContext() {
    const greating = useContext(MyContext)
  return (
    <div>
        <h1>Greating useContext hooks</h1>
        <h2>{greating}</h2>
    </div>
  )
}

export default UseContext
