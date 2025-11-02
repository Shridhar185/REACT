
// useState
// •	useState is a React Hook that lets you add state to a functional component.
// •	State means data that can change over time and when it changes, the component updates (re-renders) to show the new data.
// ________________________________________
// 🔹 Key Points about useState
// •	You call useState inside your functional component.
// •	It returns two things in an array:
//          1.	The current state value.
//          2.	A function to update that state.
// •	You can use this update function to change the state — React will then re-render the component.
// •	You can use any data type as state: number, string, object, array, boolean, etc.
// •	Each call to useState manages one piece of state.
// ________________________________________
// 🔹 Why Use useState?
// •	To store and manage dynamic data inside functional components.
// •	To make components interactive and responsive to user actions.
// •	To update the UI automatically when state changes.
// ________________________________________
// 🔹 When to Use useState?
// •	When you need to keep track of user input (like form fields).
// •	When you want to toggle visibility or other UI changes.
// •	When your component’s data changes over time (e.g., counters, fetched data).








// Using State in Functional Components with useState Hook
import React, { useState } from 'react';

function Counter() {
  // Declare state variable 'count' initialized to 0, and 'setCount' to update it
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      {/* Update state on button click */}
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
 









// Handling input value
import React, { useState } from 'react';

function NameInput() {
  const [name, setName] = useState(''); // state to hold the input value

  // handle input change event
  const handleChange = (event) => {
    setName(event.target.value); // update state with current input value
  };

  return (
    <div>
      <input 
        type="text" 
        value={name}           // controlled input value from state
        onChange={handleChange} // update state on every keystroke
        placeholder="Enter your name"
      />
      <p>Your name is: {name}</p>
    </div>
  );
}

