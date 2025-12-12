
import './App.css'
import Button from './components/button/Button'

function App() {

  const sayHello = () => {
    alert("hello ")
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

    </>
  )
}

export default App
