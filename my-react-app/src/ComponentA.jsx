import ComponentB from "./ComponentB.jsx";
import React,{useState,createContext} from "react";
export const ValueContext = createContext();

function ComponentA() {
    const [value, setValue] = useState("Losika");
    return (
        <div className="component-card">
            <h1>Component A</h1>
            <h2>Value: {value}</h2>

            <ValueContext.Provider value={value}>
                <ComponentB />
            </ValueContext.Provider>
        </div>
    );
}
export default ComponentA;