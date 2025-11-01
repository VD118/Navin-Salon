import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Content from './components/content'
import Brans from './components/Brans'
import girl from './assets/girl.jpg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Navbar />
        <Content />
        <Brans />
      </div>
    </>
  )
}

export default App
