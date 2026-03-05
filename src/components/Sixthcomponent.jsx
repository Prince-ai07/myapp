import { useState } from "react";

const Sixthcomponent = () =>{

    const [number, setNumber] = useState(50)
    return(
        <div className="Sixthcomponent">
            <h1>Welcome to my sixth component</h1>

            <h2>Current weight is: {number}</h2>

            <button onClick={ () => setNumber(55)}>Click to update weight</button>

        </div>
    )
}

export default Sixthcomponent;