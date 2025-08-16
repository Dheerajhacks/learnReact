// useEffect() = react hook that tells react do some code when:
//         this component renders
//         this component mounts
//         the state of a value

//         useEffect(function, [dependencies])

// 1. useEffect(() => {}) runs after every re-render
// 2. useEffect(() => {}, []) runs only on mount
// 3. useEffect( => {}, [value]) runs on mount + value changes

import { use, useEffect, useState } from "react";
export default function MyComponent(){
    const [count, setCount] = useState(0)
    const [color, setColor] = useState("green")

    // updates as the count changes
    // useEffect(() =>{
    //     document.title = `Count ${count}`
    // })


    // only update once as the component mounts
    // useEffect(() =>{
    //     document.title = `Count ${count}`
    // }, [])

    useEffect(() =>{
        document.title = `Count ${count} ${color}`
    },
     //[count]
     [count, color]
    )


    function addCount(){
        setCount( c => c + 1)
    }
    function subtractCount(){
        setCount( c => c - 1)
    }
    function changeColor(){
        setColor( c=> c === 'green' ? "red" : 'green')
    }
    return (
        <>
        <p style={{color: color}} >Count : {count}</p>
        <p>count: {count} </p>
        <button onClick={addCount}>Add</button>
        <button onClick={subtractCount}>Subtract</button>
        <button onClick={changeColor}>Change color</button>
        </>
    )
}