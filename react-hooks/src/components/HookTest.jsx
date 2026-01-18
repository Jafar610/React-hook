import React, {useState} from 'react'

function HookTest() {
    const [count, setCount] = useState(0)
    
    const increment = () =>{
        setCount (prevState =>{
            return prevState + 10;
        });
    }
  return (
    <div>
        <button onClick={increment}>Count: {count}</button>
    </div>
  )
}
export default HookTest
