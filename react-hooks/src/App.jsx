import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HookTest from './components/HookTest'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HookTest />
    </>
  )
}

export default App
