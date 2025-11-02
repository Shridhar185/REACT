
// Class Components in React
// -------------------------
// A Class Component is a React component defined using JavaScript ES6 classes.
// It must extend React.Component and implement a render() method that returns JSX.
// Class components have access to state, props, and lifecycle methods.

// Key Characteristics:
// - Defined as ES6 classes extending React.Component.
// - Must implement a render() method that returns JSX.
// - Can maintain local state using this.state and update it with this.setState().
// - Props are accessed via this.props.
// - Can use lifecycle methods to run code at specific points in the component's lifecycle.
// - Used primarily before React Hooks (introduced in version 16.8).
// - More verbose than functional components but useful for complex logic.
// - Still important for legacy codebases and learning purposes.

// Why Use Class Components?
// - Before Hooks, class components were the only way to manage state and lifecycle side effects.
// - Useful for complex UI logic involving state and lifecycle events.
// - Widely used in older React projects.
// - Helps in understanding React’s internal workings, especially lifecycle methods.

// When to Use Class Components?
// - Maintaining or refactoring older React projects that use class components.
// - Learning React to understand both functional and class paradigms.
// - When class-based lifecycle methods are preferred or better suit the project/team structure.






// React Lifecycle Methods
// -----------------------
// Lifecycle methods are special methods only available in class components.
// They allow running code at specific stages of a component's life:
//   1. Mounting (component created and inserted into DOM)
//   2. Updating (component props or state changed, causing re-render)
//   3. Unmounting (component removed from DOM)
//   4. Error Handling (handling errors during rendering or lifecycle)

// Lifecycle methods enable:
// - Initialization of state or data.
// - Fetching data or setting up subscriptions.
// - Cleanup before the component is removed.
// - Optimizing performance by preventing unnecessary re-renders.



// 1. Mounting Phase - When the component is created and inserted into the DOM
// constructor(props) - Initializes state and binds event handler methods; called before omponent is mounting.
// render() - Returns JSX to render UI; required method.
// componentDidMount() - Runs once immediately after mounting; ideal for API calls, subscriptions, timers.


// 2. Updating Phase - When component receives new props or state, causing re-render
// shouldComponentUpdate(nextProps, nextState) - Decides if component should re-render; returns true/false to prevent re-render.
// render() - Called again to update UI based on new props or state.
// getSnapshotBeforeUpdate(prevProps, prevState) - Called before DOM update; captures info like scroll position.
// componentDidUpdate(prevProps, prevState, snapshot) - Called immediately after the component updates and re-renders; useful for side effects like network requests.


// 3. Unmounting Phase - When the component is removed from the DOM
// componentWillUnmount() - Called just before removal; used to clean up timers, subscriptions, event listeners.


// 4. Error Handling Phase - When an error occurs in a child component during render or lifecycle
// static getDerivedStateFromError(error) - Updates state to show fallback UI after error is caught.
// componentDidCatch(error, info) - Logs error and renders fallback UI; useful for debugging.

 





















import React from 'react';

// ✅ 1. Basic Class Component
class Hello extends React.Component {
  render() {
    return <h1>Hello from Class Component</h1>;
  }
}

// ✅ 2. Class Component with Props
class Welcome extends React.Component {
  render() {
    return <h2>Welcome, {this.props.name}</h2>;
  }
}

// ✅ 3. Multiple Class Components Example
class Header extends React.Component {
  render() {
    return <header>This is the Header</header>;
  }
}

class Footer extends React.Component {
  render() {
    return <footer>This is the Footer</footer>;
  }
}

// ✅ 4. Main Component using all above
class App extends React.Component {
  render() {
    return (
      <div>
        <Header />
        <Hello />
        <Welcome name="Shridhar" />
        <Footer />
      </div>
    );
  }
}

// ✅ Export the main component and named components
export default App;
export { Hello, Welcome, Header, Footer };
