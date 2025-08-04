import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Componets/Layout/Header/Header'
import test from './assets/Screenshot 2025-08-04 at 2.29.31 PM.png'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <Header/>
      
    </div>
    </>
  )
}

export default App
