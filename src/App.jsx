
// *  Basic1 is a usable React component inside App.jsx.
// *  ./ means look in the current folder.
// *  ./Basic1 refers to the Basic1.jsx file in the same directory or can be path wrt to current folder









// Importing a single default exported component from Basic1.jsx
// import Basic1 from './Basic1';       

// Importing F1 as the default export and F2 as a named export from Basic1.jsx
// import F1, { F2 } from './Basic1';    

// Importing a single default exported component (Welcome) from Basic1.jsx
// import Welcome from './Basic1';       

// import ButtonComponent from './Basic1';       


// function App() {

//     function showAlert() {
//         alert("Button Clicked!")
//     }

//     return (
//         <>
//             {/* <Basic1 />  */}

//             {/* <F1/>
//             <F2/> */}

//             {/* Rendering the Welcome component and passing a prop */}
//             {/* <Welcome name = "Shriram"/>
//             <Welcome name = "Abhay"/> */}

//             {/* Rendering the Welcome component and passing multiple props */}
//             {/* <Welcome name = "Arjun" age = {25}/>
//             <Welcome name = "shiva" age = {100}/> */}

//             {/* Passing showAlert function as a prop to the ButtonComponent */}
//             <ButtonComponent handleClick={showAlert} />


//         </>
//     );
// }

// export default App;





 






















// Usestate 
// State in React is used to manage dynamic data within a component.Unlike props (which are read-only), state can be changed inside the component.
// State is used to Allow components to remember data between renders.
// When state changes, the component automatically re-renders. Useful for user input, API data, counters, form handling, etc.

// const [state, setState] = useState(initialValue);
// useState     → A React Hook used to create a state variable.
// state        → The current value of the state.
// setState     → A function to update the state.
// initialValue → The default state value (can be a number, string, array, object, etc.).


// import { useState } from "react";

// function Counter() {
//     // Declare a state variable "count" with an initial value of 0
//     const [count, setCount] = useState(0);

//     return (
//         <>
//             <h1>Count: {count}</h1>
//             {/* Updating state when button is clicked */}
//             <button onClick={() => setCount(count + 1)}>Increase</button>
//         </>
//     );
// }

// export default Counter;

















// Updating Message from Child Component _______________________________


import { useState } from 'react';
import ChildComponent from './Basic1';

function App() {
    const [message, setMessage] = useState("");

    function handleDataFromChild(data) {
        setMessage(data);
    }

    return (
        <>
            <h1>Message from Child: {message}</h1>
            <ChildComponent sendData={handleDataFromChild} />
        </>
    );
}

export default App;






