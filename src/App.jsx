
import Batsman from './Batsman'
import Counter from './count'
import './App.css'

function App() {
  function handleClick(){
    alert("I am Clicked")
  }

  const handleClick3 = () => { 
    alert("clicked 3")
  }


    const addNumber  = (num) => { 
      const result = num + 5;
      alert(result)
    }
  return (
    <>
      <Batsman></Batsman>
      <Counter></Counter>
      <h3>Vite + React</h3>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2(){ 
        alert("I am Clicked2")
      }}>Click Me2</button>
      <button onClick={handleClick3}>Click Me3</button>
      <button onClick={() => {alert("I am clicked4")}}>Click Me4</button>
      <button onClick={() => addNumber(5)}>Clicked 5</button>
    </>
  )
}

export default App
