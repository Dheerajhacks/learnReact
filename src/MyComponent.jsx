
import { useState } from "react";

export default function MyComponent(){
    const [count, setCount] = useState(0);

    function increment(){
        setCount(count+1);

        setCount(count + 1) // doesn't update count by 2
        // it only updates by 1
        // because to increase the performace react updates all of them at a time 
    }
    function decrement(){
        setCount(count => count -1);
        setCount(count => count -1);
        setCount(count => count -1);

        // using updated function to use multiple state changes

    }
    function reset(){
        setCount(0)
    }
    return(
        <div>
            <p>Count: {count}</p>
            <button onClick={decrement}>decrement</button>
            <button onClick={reset}>reset</button>
            <button onClick={increment}>increment</button>
        </div>
    )
}