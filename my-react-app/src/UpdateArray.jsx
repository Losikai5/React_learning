import React ,{useState} from "react";
function UpdateArray() {
    const [food, setFood] = useState(["Pizza", "Burger", "Pasta"]);
    function handleAddFood() {
        const newFood = document.getElementById("add-sushi").value;
        document.getElementById("add-sushi").value = "";
        setFood((c) => [...c, newFood]);
    }
    function handleRemoveFood(index) {
        setFood(food.filter((_, i) => i !== index));
    }

    return(
        <div className="update-array-card">
            <h1 className="update-array-title">Favorite Foods</h1>
            <p className="update-array-description">Click an item to remove it from the list.</p>
            <ul className="update-array-list">
                {food.map((f, index) => (
                    <li className="update-array-item" key={index} onClick={() => handleRemoveFood(index)}>
                        {f}
                        </li>
                ))}
            </ul>
            <div className="update-array-controls">
                <input className="update-array-input" type="text" placeholder="Enter new food" id="add-sushi" />
                <button className="update-array-button" onClick={handleAddFood}>Add Food</button>
            </div>
        </div>
    )
}

export default UpdateArray;
