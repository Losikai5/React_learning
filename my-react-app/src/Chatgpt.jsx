import React, { useState } from "react";

function Chatgpt() {
    const [car, setCar] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [model, setModel] = useState("");
    const [year, setYear] = useState(new Date().getFullYear());

    function handleAdd(event) {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedModel = model.trim();

        if (!trimmedName || !trimmedModel || !price || !year) {
            return;
        }

        const newCar = {
            name: trimmedName,
            price,
            model: trimmedModel,
            year,
        };

        setCar((c) => [...c, newCar]);
        setName("");
        setPrice("");
        setModel("");
        setYear(new Date().getFullYear());
    }

    function removeCar(index) {
        setCar((c) => c.filter((_, i) => i !== index));
    }

    return (
        <div className="car-ui-shell">
            <section className="car-ui-panel">
                <header className="car-ui-header">
                    <p className="car-ui-kicker">Garage Manager</p>
                    <h1>Build your car list</h1>
                    <p className="car-ui-subtitle">Add vehicles and keep your collection organized.</p>
                </header>

                <form className="car-ui-form" onSubmit={handleAdd}>
                    <div className="car-ui-grid">
                        <label className="car-ui-field" htmlFor="names">
                            <span>Car name</span>
                            <input
                                type="text"
                                id="names"
                                placeholder="e.g. Mustang"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                            />
                        </label>

                        <label className="car-ui-field" htmlFor="models">
                            <span>Model</span>
                            <input
                                type="text"
                                id="models"
                                placeholder="e.g. GT"
                                value={model}
                                onChange={(event) => setModel(event.target.value)}
                            />
                        </label>

                        <label className="car-ui-field" htmlFor="prices">
                            <span>Price ($)</span>
                            <input
                                type="number"
                                id="prices"
                                min="0"
                                placeholder="e.g. 45000"
                                value={price}
                                onChange={(event) => setPrice(event.target.value)}
                            />
                        </label>

                        <label className="car-ui-field" htmlFor="years">
                            <span>Year</span>
                            <input
                                type="number"
                                id="years"
                                min="1886"
                                max={new Date().getFullYear() + 1}
                                value={year}
                                onChange={(event) => setYear(event.target.value)}
                            />
                        </label>
                    </div>

                    <button className="car-ui-add-btn" type="submit">
                        Add Car
                    </button>
                </form>

                <section className="car-ui-list-block">
                    <div className="car-ui-list-title-row">
                        <h2>Cars ({car.length})</h2>
                        <span>Click remove to delete an item.</span>
                    </div>

                    {car.length === 0 ? (
                        <p className="car-ui-empty">No cars yet. Add your first one above.</p>
                    ) : (
                        <ul className="car-ui-list">
                            {car.map((c, index) => (
                                <li key={`${c.name}-${c.model}-${index}`} className="car-ui-item">
                                    <div className="car-ui-item-main">
                                        <strong>{c.name}</strong>
                                        <p>
                                            {c.model} • {c.year}
                                        </p>
                                    </div>
                                    <div className="car-ui-item-side">
                                        <span>${c.price}</span>
                                        <button type="button" onClick={() => removeCar(index)}>
                                            Remove
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </section>
        </div>
    );
}

export default Chatgpt;