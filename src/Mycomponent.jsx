import { useState } from "react";
export default function MyCompon(){
    const [car, setCar] = useState({year: 2024, make: "Ford", model: "Mustang"})
    function handleYearChange(e){
        // setCar({year : 2025});  we shouldn't do this directly 
        // as it will replace {year: 2024, make: "Ford", model: "Mustang"} 
        // with {year : 2025}
        setCar({...car, year: e.target.value})
    }
    function handleMakeChange(e){
        setCar(car => ({...car, make: e.target.value})) //
    }
    function handleModelChange(e){
        setCar({...car, model: e.target.value})
    }
    return(
        <div>
            <p>Your fav car is {car.year} {car.make} {car.model} </p>

            <input type="number" onChange={handleYearChange} value={car.year} />
            <input type="text" onChange={handleMakeChange} value={car.make} />
            <input type="text" onChange={handleModelChange} value={car.model} />
        </div>
    )
}