// Function Name Should Start with a Capital Letter
// JSX is a syntax extension of JavaScript that lets you write HTML-like code inside JavaScript.
// A function in JavaScript is just a block of code that runs when called.
// A React component is a function, but instead of returning a string or number, it returns JSX
// A React component is a function, but not all functions are React components.



// You Cannot Have Multiple export default Statements in One File
// Choose One Component as the Default Export

// function Greeting() {
//     return <h1>Hello World!</h1>;
// }
// export default Greeting;  // Default export




// JSX must return only one parent element. If you have multiple elements, wrap them in a div or React Fragment (<>...</>).

// function MyComponent() {
//     return (
//         <>
//             <h1>Hello</h1>
//             <p>Welcome to React!</p>
//         </>
//     );
// }
// export default Greeting;  // Default export




// Embedding JavaScript in JSX and exporting multiple components

// function F1() {
//     let name = "Shridhar";
//     return <h1>Hello: {name}</h1>;  
// }

// function F2() {
//     let age = 50;
//     return <h1>Age: {age}</h1>;  
// }

// export default F1;      // Default export for F1
// export { F2 };          // Named export for F2






































// Props (short for properties) allow data to be passed from a parent component to a child component in React.
// props is an object that holds the values passed from the parent component.
// Props are read-only (immutable).
// Props make components reusable by passing different values.
// Props are passed as attributes in JSX.








// Welcome component that receives a name prop.________________________
// function Welcome(props) {
//     return <h1>Hello, {props.name}!</h1>;
// }
// export default Welcome;







// Welcome component that receives multiple props._____________________

// function Welcome(props) {
//     return (
//         <>
//             <h1>Hello, {props.name}!</h1>
//             <h1>User: {props.name}, Age: {props.age}</h1>
//         </>
//     );
// }
// export default Welcome;



 




// Destructuring Props (Cleaner Code)__________________________________
// Instead of props.name and props.age, we can destructure props.

// function Welcome({ name, age }) {
//     return <h1>User: {name}, Age: {age}</h1>;
// }
// export default Welcome;








// Default Props (Setting Default Values)______________________________
// If no prop is provided, we can set default values.
 
// function Welcome({ name = "Unknown", age = 18, country = "India" }) {
//     return (
//         <>
//             <h1>User: {name}, Age: {age}</h1>
//             <h1>Country: {country}</h1>
//         </>
//     );
// }
// export default Welcome;


// ******* OR **********


// function Welcome(props) {
//     return (
//         <>
//             <h1>User: {props.name}, Age: {props.age}</h1>
//             <h1>Cast: {props.cast}</h1>
//         </>
//     );
// }
// // Setting default props
// Welcome.defaultProps = {
//     name: "Unknown",
//     age: 18,
//     cast: "Guest"
// };
// export default Welcome;








// Passing Functions as Props _________________________________________
// Functions can be passed as props from a parent component to a child component.
// This is useful for handling events or updating the parent state.
// When the button is clicked, it calls the handleClick function, which is defined in the parent.

// function ButtonComponent({ handleClick }) {
//     return (
//         <>
//             <h1> Click Below Button To Get Alert</h1>
//             <button onClick={handleClick}>Click Me</button>
//         </>
//     );
// }

// export default ButtonComponent;























// Passing Data from Child to Parent (Using a Function) ______________________________________________________________________

// function ChildComponent({ sendData }) {
//     return (
//         <button onClick={() => sendData("Hello from Child!")}>
//             Send Data to Parent
//         </button>
//     );
// }

// export default ChildComponent;








