import { useState } from "react";

export default function MyComponent(){
    const[cars, setCars] = useState([])
    const[carYear, setCarYear] = useState(2025)
    const[carMake, setCarMake] = useState("")
    const[carModel, setCarModel] = useState("")

    function handleAddCar(){
        const newCar = {year: carYear, make: carMake, model: carModel}
        setCars([...cars, newCar])

        setCarYear(2025)
        setCarMake("")
        setCarModel("")
    }
    function handleRemoveCar(index){
        setCars(cars.filter((_, i) =>(
            i !== index
        )))
    }
    function handleYearChange(e){
        setCarYear(e.target.value)
    }
    function handleMakeChange(e){
        setCarMake(e.target.value)
    }
    function handleModelChange(e){
        setCarModel(e.target.value)
    }
    return <div>
        <h1>List of car objects</h1>
        <ul>
            {cars.map((car, index) =>(
                <li key={index} onClick={() => handleRemoveCar(index)}>
                    {car.year} {car.make} {car.model}
                </li>
            ) )}
        </ul>
        <input type="number" value={carYear} onChange={handleYearChange} />
        <input type="text" value={carMake} onChange={handleMakeChange} />
        <input type="text" value={carModel} onChange={handleModelChange} />
        <button onClick={handleAddCar}>Add car</button>
    </div>
}