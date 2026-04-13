import React, { useState } from "react";
function Counter() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(c => c + 1);
    }
    const decrement = () => {
        setCount(c => c - 1);
    }
    const reset = () => {
        setCount(0);
    }

    return (
        <div className="counter">
            <p>Count: {count}</p>
            <button className="btnCounter" onClick={increment}>
                Increment
            </button>
            <button className="btnCounter" onClick={decrement}>
                Decrement
            </button>
            <button className="btnCounter" onClick={reset}>
                Reset
            </button>
        </div>
    );
}
export default Counter;