// State 
// State is a built-in object that stores dynamic data or information specific to a component. 
// It enables components to manage their own data that can change over time and automatically trigger UI updates when modified.
// •	State is mutable and updated via setState in class components or the useState hook in functional components.
// •	Changes in state cause the component to re-render, reflecting the updated UI.
// •	State is local and private to the component—it is not shared like props.
// •	Can hold any data type: string, number, object, array, boolean, etc.
// •	Managed internally within the component and should never be mutated directly.






// state is how class components store and manage data.
// useState is a Hook that brings state management to functional components.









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










// Using State in Class Components
import React from 'react';

class Counter extends React.Component {
  // Initialize state in constructor
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    // Use setState to update state and trigger re-render
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        {/* Call increment method on button click */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}
 