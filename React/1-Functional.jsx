// Functional Components
// Functional components are just javascript functions that return JSX.
// •    They are JavaScript functions that accept props as arguments and return JSX.
// •	Introduced as stateless, but can manage state using React Hooks (useState, useEffect, etc.).
// •	Simpler and more concise compared to class components.
// •	Easy to read, write, and test.
// •	No need to use this keyword.
// •	Lifecycle features can be used with hooks.
// •	Can use all React features via hooks since React v16.8+.











// ❌ You Cannot Have Multiple export default Statements in One File
// ✅ Choose only one component to be the default export per file

// function Greeting() {
//     return <h1>Hello World!</h1>;
// }
// export default Greeting;  // ✅ Default export








// ❌ JSX must return only one parent element
// ✅ Wrap multiple elements in a single parent like a <div> or React Fragment (<>...</>)

// function MyComponent() {
//     return (
//         <>
//             <h1>Hello</h1>
//             <p>Welcome to React!</p>
//         </>
//     );
// }
// export default MyComponent;  // ✅ Correct default export








// ✅ Embedding JavaScript in JSX and exporting multiple components

// function F1() {
//     let name = "Shridhar";
//     return <h1>Hello: {name}</h1>;  
// }

// function F2() {
//     let age = 50;
//     return <h1>Age: {age}</h1>;  
// }

// ✅ Option 1: One default export and one named export
// export default F1;
// export { F2 };

// ✅ Option 2: Multiple named exports only
// export { F1, F2 };









// ______________In Parent Component (e.g., App.jsx)__________________

// ✅ If Greeting is the default export from Child.jsx
// import Greeting from './Child';          // Imports default exported 'Greeting'
// import Child from './Child';	            // This also imports the default export, but you're renaming it to Child(any name) locally.


// ✅ If F1 is the default export and F2 is a named export from Child.jsx
// import F1, { F2 } from './Child';        // Imports F1 as default, F2 as named

// ✅ If both F1 and F2 are named exports only
// import { F1, F2 } from './Child';        // Imports both as named


















import React from 'react';

// ✅ 1. Basic Functional Component (Named Function)
function Hello() {
  return <h1>Hello, World!</h1>;
}

// ✅ 2. Arrow Function Component
const Greet = () => {
  return <p>Welcome to React!</p>;
};

// ✅ 3. Functional Component with Props
function Welcome(props) {
  return <h2>Hello, {props.name}</h2>;
}


// ✅ 4. Component 1: Header
function Header() {
  return <header>This is the Header</header>;
}

// ✅ 5. Component 2: Footer
function Footer() {
  return <footer>This is the Footer</footer>;
}

// ✅ 6. Main Component using all others
function App() {
  return (
    <div>
      <Header />
      <Hello />
      <Greet />
      <Welcome name="Shridhar" />
      <Footer />
    </div>
  );
}

// ✅ Exporting components
// Default export for App
export default App;

// Named exports for reusability elsewhere
export { Hello, Greet, Welcome, Header, Footer };
