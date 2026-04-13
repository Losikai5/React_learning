import React,{useState} from "react";

function UpdateArrayObjects() {
    const [cars, setCars] = useState([]);
    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carBrand, setCarBrand] = useState("");
    const [carModel, setCarModel] = useState("");

    function handleAddCar() {
        const newCar = {
            year: carYear,
            brand: carBrand,
            model: carModel
        };
        setCars(c => [...c, newCar]);
        setCarYear(new Date().getFullYear());
        setCarBrand("");
        setCarModel("");

    }
    function handleRemoveCar(index) {
        setCars(c => c.filter((_, i) => i !== index));
    }
     
    function handleYearChange(e) {
        setCarYear(e.target.value);

    }
    function handleBrandChange(e) {
        setCarBrand(e.target.value);
    }
    function handleModelChange(e) {
        setCarModel(e.target.value);
    }

   return(
    <div className="update-array-objects-card">
        <h1 className="update-array-objects-title">Car Collection</h1>
        <p className="update-array-objects-subtitle">Add cars to your collection and remove any item by clicking its button.</p>
        <ul className="update-array-objects-list">
            {cars.map((car, index) => (
                <li className="update-array-objects-item" key={index}>
                    <span className="update-array-objects-item-text">
                        {car.year} {car.brand} {car.model}
                    </span>
                    <button className="update-array-objects-remove" onClick={() => handleRemoveCar(index)}>Remove</button>
                </li>
            ))}
        </ul>
        <div className="update-array-objects-form">
            <input className="update-array-objects-input" type={"number"} value={carYear} onChange={handleYearChange} placeholder="Year"/>
            <input className="update-array-objects-input" type={"text"} value={carBrand} onChange={handleBrandChange} placeholder="Brand"/>
            <input className="update-array-objects-input" type={"text"} value={carModel} onChange={handleModelChange} placeholder="Model"/>
            <button className="update-array-objects-add" onClick={handleAddCar}>Add Car</button>
        </div>

    </div>
   );
}
export default UpdateArrayObjects;