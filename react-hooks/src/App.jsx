import { useState, createContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HookTest from './components/HookTest'
import ObjState from './components/ObjState'
import UseEffect from './components/UseEffect'
import Component1 from './components/Component1'

export const MyContext = createContext();

function App() {
  return (
    <>
      {/* <HookTest /> */}
      {/* <ObjState /> */}
      {/* <UseEffect /> */}
      <div>
        <MyContext.Provider value='Hello Jafar Welcome to React Hooks'>
            <Component1/>
        </MyContext.Provider>
      </div>
    </>
  )
}

export default App
