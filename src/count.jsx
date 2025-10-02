import { useState } from "react"

export default function Counter(){ 

    const [count,setCount] = useState(0);

    const handleClick = () => { 
        const newCount = count + 1;
        setCount(newCount)
    }


    const countStyle = {
        border:'2px solid salmon',
        padding:'12px'
    }
    return(
        <div style={countStyle}>
            <h3>Count: {count}</h3>
            <button onClick={handleClick}>Add</button>
        </div>
    )
}