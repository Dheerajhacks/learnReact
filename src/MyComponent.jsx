import { useState } from "react";

export default function MyComponent(){
    const [name, setName] = useState("guest") // returns a variable and a setter func

    const updateName=() =>{
        setName("songe")
    }
    return(<div>
        <p>Name: {name} </p>
        <button onClick={updateName}>change name</button>
    </div>)
}