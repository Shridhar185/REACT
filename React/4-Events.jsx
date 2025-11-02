Events in React
// Events in React are user interactions or browser actions such as clicks, form submissions, typing, etc. 
// React handles these using its SyntheticEvent system and JSX-style syntax.



// •	React events are named using camelCase (e.g., onClick, onChange), unlike HTML where they are lowercase.
// •	Event handlers are passed as functions, not strings (e.g., onClick={handleClick}, not onClick="handleClick()").
// •	React uses its own event system called SyntheticEvent, which works the same way across all browsers.
// •	You don’t need to manually add or remove event listeners; React handles this automatically.
// •	Event handlers can be inline functions or separate methods defined elsewhere.
// •	The event handler receives an event object that contains details about the event (like mouse position, key pressed, etc.).
// •	You can prevent default browser actions (like form submission reloading the page) by calling event.preventDefault() inside the handler.
// •	In class components, you may need to bind event handlers to make sure this works correctly.
// •	React groups multiple state updates triggered by events for better performance.
// •	Unlike plain JavaScript, you do not use addEventListener; React manages events behind the scenes.
// •	To pass additional data to an event handler, wrap it in an arrow function, for example: onClick={() => handleClick(id)}.
// •	React’s event system is simpler and more reliable across different browsers because of SyntheticEvent.




















// React events are named using camelCase (e.g., onClick, onChange), unlike HTML where they are lowercase.
// <button onClick={() => alert('Clicked!')}>Click Me</button>



// Event handlers are passed as functions, not strings (e.g., onClick={handleClick}, not onClick="handleClick()").
// function handleClick() {
//     alert('Clicked!');
// }
// In HTML : <button onClick="handleClick()">Click</button>
// In JSX  : <button onClick={handleClick}>Click</button>



 
// 1. Native (Normal) Events in JavaScript
// Normally, in plain JavaScript, you handle events like this:
document.getElementById('myButton').addEventListener('click', function() {
  alert('Button clicked!');
});

// But, different browsers (like Chrome, Firefox, or Internet Explorer) sometimes handle these events differently. 
// This can make your code complicated if you want it to work everywhere.

    
// 2. Problems with Cross-Browser Compatibility
// Different browsers like Chrome, Firefox, Safari, Edge are built by different companies.
// They sometimes implement event handling in different ways.
// Event naming is different: Sometimes, the same event is called by different names.
// Extra work: You might have to write extra code to make sure your website works the same in all browsers.


// 3. How React Helps: Synthetic Events
// React created its own SyntheticEvent system. to solve these problems. 
// Synthetic events are like a universal translator: no matter which browser you use, React makes sure events work the same way everywhere.
// SyntheticEvent is a wrapper around the native browser event.
// It normalizes the event properties and behavior so the event object is the same no matter which browser the app is running on.
// This means React event handlers can rely on consistent event objects without worrying about browser quirks.
// React also automatically manages event listeners under the hood, so you don’t need to add or remove them manually.
// No need to use addEventListener or removeEventListener; React handles this internally. 
// Event pooling: React reuses event objects to make your app faster and more efficient.



// 4. How to Use React Events
// event: This is a synthetic event object, provided by React. It works the same in every browser.

function App() {
  function handleClick(event) {
    event.preventDefault(); // Prevent default browser action (e.g., form reload)
    alert('Button clicked!');
  }

  return (
    <button onClick={handleClick}>Click me!</button>
  );
}



// Event	                Description
// onClick	        Fires on mouse click (press + release)
// onDoubleClick	Fires when double-clicked
// onMouseEnter	    Fires when mouse enters element (no bubbling)
// onMouseLeave	    Fires when mouse leaves element
// onMouseDown	    Fires when mouse button is pressed
// onMouseUp	    Fires when mouse button is released














//  Passing Arguments to Event Handlers
// To pass data in an event handler, wrap the handler in an arrow function.

function App() {
  function handleClick(id) {
    alert(`Button ${id} clicked`);
  }

  return <button onClick={() => handleClick(5)}>Click Me</button>;
}





// Prevent Default Behavior
// Just like native events, use event.preventDefault() to stop the default action.
// For example:A <form> submits and reloads the page. 

function App() {
    function handleSubmit(event) {
        event.preventDefault(); // Stops form from reloading the page
        alert('Form submitted');
    }

    return (
        <form onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
        </form>
    );
}





// Stop Propagation
// Use event.stopPropagation() to stop the event from bubbling up to parent elements.
// "bubbles up" — meaning the same event is triggered on its parent, grandparent, and so on.
// Imagine clicking a button inside a box:
    // Without stopPropagation: Both the button and the box react to the click.
    // With stopPropagation: Only the button reacts; the box doesn't know it was clicked.

function App() {
    function handleParentClick() {
        alert("Parent clicked");
    }

    function handleChildClick(event) {
        event.stopPropagation(); // prevents bubbling
        alert("Child clicked");
    }

    return (
        <div onClick={handleParentClick} style={{ padding: "20px", backgroundColor: "lightgray" }}>
            <button onClick={handleChildClick}>Click Me</button>
        </div>
    );
}









// Event Binding in Class Components

class App extends React.Component {
  constructor() {
    super();
    this.state = { count: 0 };
    this.handleClick = this.handleClick.bind(this); // binding
  }

  handleClick() {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return <button onClick={this.handleClick}>Click</button>;
  }
}





 












