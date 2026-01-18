import React, {useState, useEffect} from 'react'

function UseEffect() {
    const[count, setCount] = useState(0);
    const[age, setAge] = useState(22);


    useEffect(()=>{
        document.title = `Count ${count}`;
        console.log("hello")
    }, [count])
  return (
    <div>
        <h1>Count : {count} </h1>
        <h2>Age : {age}</h2>
        <button onClick={()=>setCount(count + 1)}>Count</button>
        <button onClick={()=>setAge(age + 1)}>Add Age</button>
    </div>
  )
}

export default UseEffect