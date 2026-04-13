import React, { useContext } from "react";
import { ValueContext } from "./ComponentA.jsx";

function ComponentD() {
    const bye = useContext(ValueContext);

    return (
        <div className="component-card">
            <h1>Component D</h1>
            <p>Value: {bye}</p>
        </div>
    );
}
export default ComponentD;