import { useState,useEffect, useRef } from "react";

function Ref_use() {
    
    const inputref1 = useRef(null);
    const inputref2 = useRef(null);
    const inputref3 = useRef(null);

    useEffect(() => {
        console.log("Component mounted or updated");
    }, []);

    function handleRef1() {
        inputref1.current.focus();
        inputref1.current.style.backgroundColor = "yellow";
        inputref2.current.style.backgroundColor = "";
        inputref3.current.style.backgroundColor = "";
    }
     function handleRef2() {
        inputref2.current.focus();
        inputref2.current.style.backgroundColor = "yellow";
        inputref1.current.style.backgroundColor = "";
        inputref3.current.style.backgroundColor = "";
    }
     function handleRef3() {
        inputref3.current.focus();
        inputref3.current.style.backgroundColor = "yellow";
        inputref1.current.style.backgroundColor = "";
        inputref2.current.style.backgroundColor = "";
    }

    return (
        <>
            <button onClick={() => handleRef1()}>Increment</button>
            <input type="text" ref={inputref1} />
             <button onClick={() => handleRef2()}>Increment</button>
            <input type="text" ref={inputref2} />
             <button onClick={() => handleRef3()}>Increment</button>
            <input type="text" ref={inputref3} />

        </>
    );
}
export default Ref_use;