import React, {useState} from "react";
function ObjectsArray() {
    const [car, setCar] = useState({
        brand: "Toyota",
        model: "Camry",
        year: 2020
    })
    function handleyrchange(e) {
        setCar(c => ({...c, year: e.target.value}));
    }
    function handlebrandchange(e) {
        setCar(c => ({...c, brand: e.target.value}));
    }
    function handlemodelchange(e) {
        setCar(c => ({...c, model: e.target.value}));
    }
    return(
        <div className="objects-array-card">
            <p className="objects-array-heading">Build your car profile</p>
            <div className="objects-array-summary">
                <span className="objects-array-summary-label">Your favorite car is</span>
                <strong className="objects-array-summary-value">{car.year} {car.brand} {car.model}</strong>
            </div>
            <div className="objects-array-fields">
                <input className="objects-array-input" type="text" value={car.brand} onChange={handlebrandchange} placeholder="Brand"/>
                <input className="objects-array-input" type="text" value={car.model} onChange={handlemodelchange} placeholder="Model"/>
                <input className="objects-array-input" type="number" value={car.year} onChange={handleyrchange} placeholder="Year"/>
            </div>
        </div>

    );
}
export default ObjectsArray;    
