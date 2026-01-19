import React, {useEffect, useState} from 'react'

function HookTest() {
    const[count, useCount] = useState(0)

   const increment = ()=>{
        useCount((prevState)=>{
            return prevState + 1
        })
   }

   useEffect(()=>{
    document.title = `Count : ${count}`;
    console.log('hello world')
   }, [count]);


  return (
    <div>
        <button onClick={increment}>Count: {count}</button>
    </div>
  )
}

export default HookTest