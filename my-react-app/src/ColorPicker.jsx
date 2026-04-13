import React, {useState} from "react";
function ColorPicker() {
    const [color, setColor] = useState("red");  
    function handleChange(e) {
        setColor(e.target.value);
    }
    return (
        <div className="color-picker-container">
            <h1 className="color-picker-title">Color Picker</h1>
            <p className="color-picker-subtitle">Pick a tone and preview it instantly.</p>
            <div className="color-options" style={{backgroundColor: color}}>
                <p className="selected-color-text">Selected Color: {color}</p>
            </div>
            <label className="color-picker-label" htmlFor="color-input">
                Select a color:
            </label>
            <input className="color-picker-input" id="color-input" type="color" value={color} onChange={handleChange} />
            <p className="selected-color-value">Hex value: {color}</p>
        </div>
    );

}
export default ColorPicker;