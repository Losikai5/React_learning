import { useState,useEffect} from "react";

function Effects_use() {
    const [count, setCount] = useState(0);
    const [color, setColor] = useState("red");

    function handleClick() {
        setCount(count + 1);
    }
    function handleClick2() {
        setCount(count - 1);
    }
    useEffect(() => {
        document.title = `You clicked ${count} times and color is ${color}`;
    }, [count,color]);
    return (
        <div>
            <h1>Effects_use</h1>
            <p style={{color:color}}>You clicked {count} times</p>
            <button onClick={handleClick}>
                Click me
            </button>
            <button onClick={handleClick2}>
                Click me (decrement)
            </button>
            <button onClick={() => setColor(color === "red" ? "blue" : "red")}>
                Change color
            </button>

        </div>
    );
}
export default Effects_use;