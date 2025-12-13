

import { useState } from 'react'
import Button from './components/button/Button'
import Input from './components/input/Input'

import classes from './styles.module.scss'
function App() {

  const [formData, setData] = useState({ name: "" })

  const sayHello = () => {
    alert("hello ")
  }

  const handleChange = (e) => {
    setData(e.target.value)
  }


  return (
    <>
      {/* button */}
      <div style={{ display: "flex", gap: "10px" }}>
        <Button button_text={"primary"} variant='primary' onClick={sayHello} />
        <Button button_text={"secondary"} variant='secondary' onClick={sayHello} />
        <Button button_text={"ternary"} variant='outline' onClick={sayHello} />
        <Button button_text={"info"} variant='danger' size='md' onClick={sayHello} />
        <Button button_text={"info"} aria-label="submit the form" width={"300px"} size={"md"} variant='primary' loader_text='submitting...' onClick={sayHello} />

        {/* <Button button_text={"warning"} variant='success' borderRadius={"20px"} padding={"2px 32px"} onClick={sayHello} /> */}
      </div>



      {/* 2. input */}
      <Input name={formData.name} value={formData.name} onChange={handleChange} type='text' star={"*"} placeholder={"Enter your Name "} label={"name"} />

      {/* 2. input */}
      <Input onChange={handleChange}  disabled={false} type='number' star="*" second_class={classes.input_custom_style} placeholder={"eg, 123456789"} label={"Mobile Number"} />
    </>
  )
}

export default App
