import { useEffect, useState, useRef } from "react";


function MyComponent(){
    // const [n, setn] = useState(0)
    const ref = useRef(0)
    function handleClick(){
    // setn(n+1);
        ref.current++;
        console.log(ref.current);
    }
    useEffect(()=>{console.log('component rendered')})
    return(
        <>
        <button onClick={handleClick}>Click Me..!!</button>
        </>
    )
}

export default MyComponent;