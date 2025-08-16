import { useState } from "react";

export default function MyComponent(){
    const [foods, setFoods] = useState(["Apple", "orange", "Banana"])

    function handleAddFood(){
        const newFood = document.getElementById("foodInput").value;
        document.getElementById("foodInput").value = ""

        setFoods(prevstate => ([...foods, newFood]));

    }
    function handleRemoveFood(index){
        setFoods(foods.filter((_, i) => 
            (i !== index) //
        ))
    }
    return(
        <div>
            <h2>List of food</h2>
            <ul>
                {foods.map((food, index) => (
                <li onClick={() =>handleRemoveFood(index)} key={index} >{food}</li> // need to provide key, inorder to pass param to the function we need to conver it to arrow function
                ))}
            </ul>
            <input type="text"  id="foodInput"/>
            <button onClick={handleAddFood}>Add food</button>
        </div>
    )
}