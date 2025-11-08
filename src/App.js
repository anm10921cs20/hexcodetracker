import React from 'react'
import Header from './Header'
import './App.css'
import Square from './Square'
import Input from './Input'
import { useState } from 'react'

const App = () => {
  const [colorName, setColorName] = useState('')
  const [colorHex, setColorHex] = useState('')
  const [bgColor, setBgColor] = useState(true)

  

  return (
    <main className='app'>
      <Header />
      <Square 
      colorName = {colorName}
      colorHex = {colorHex}
      bgColor={bgColor}
      />
      <Input colorName={colorName}
      setColorName={setColorName}
      colorHex={colorHex}
      setColorHex={setColorHex}
      bgColor={bgColor}
      setBgColor={setBgColor}
       />
    </main>


  )
}

export default App
