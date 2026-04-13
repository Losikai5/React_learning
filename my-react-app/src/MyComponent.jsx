import React, {use, useState} from "react";
function MyComponent() {
    const [name, setName] = useState("kade");
    const [age, setAge] = useState(20);
    const [isEmployed, setIsEmployed] = useState(false);

    const Updatename = () => {
        setName("Losika");
    }
    const Updateage = () => {
        setAge(age + 1 );
    }
    const BtnEmployed = () => {
        setIsEmployed(!isEmployed);
    }
    return(
        <div>   
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <p>Is Employed: {isEmployed ? "Yes" : "No"}</p>
            <button onClick={BtnEmployed}>Toggle Employment Status</button>
            <button onClick={Updateage}>Increase Age</button>
            <button onClick={Updatename}>Set Name</button>
        </div>
    );

}
export default MyComponent;