import { useState } from "react";

const Fifthcomponent = () =>{

    // The useState() hook enables us to create dynamic websites whereby it usually has the start/ initial state followed by a state that get shown when some effects happen on our website.
    // The useState hook enables us to dynamically change the contents of a variable when an effect takes place

    const [number, setNumber] = useState(10)

    return(
        <div className="Fifthcomponent">

            {/* Below we bind our value for number */}
            <h1>Welcome to my fifth component</h1>

            <h2>Current number is: {number}</h2>

            {/* Call the setNumber function to update the number after a click effect. */}
            <button onClick={ () => setNumber(20)}>Click to update the Number</button>
        </div>
    )
}

export default Fifthcomponent;

// Create a Sixthcomponent.jsx. Inside of it, have the useState hook with the intial value of weight being 50kg, have a button to update the weight to 55kg when the button is clicked. Render the component on App.js

// Research on routing in Reactjs.