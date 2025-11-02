// React Hooks
// • Hooks are special functions introduced in React 16.8 that let you use state and other React features in functional components.
// • Before hooks, only class components could have state and lifecycle methods; now, functional components can do that too.
// • Hooks help write cleaner, simpler, and reusable code without needing classes.

// Key Points about Hooks
// • The most common hook is useState — it lets you add state to functional components.
// • Another important hook is useEffect — it lets you run side effects (like fetching data, setting timers) in functional components.
// • Hooks always start with the word use (like useState, useEffect, useContext).
// • Hooks cannot be used inside loops, conditions, or nested functions — they must be called at the top level of a React function.
// • You can create your own custom hooks to reuse stateful logic across components.
// • Hooks help keep components more readable and easier to test.
// • React provides several built-in hooks: useState, useEffect, useContext, useReducer, useRef, and more.

// Why Use Hooks?
// • To write functional components with state and lifecycle features.
// • To reuse stateful logic between components easily.
// • To avoid the complexity of classes (like binding this).
// • To make code more modular and easier to maintain.

// When to Use Hooks?
// • When you want to use state or lifecycle events inside a functional component.
// • When you want to share logic between multiple components using custom hooks.
// • When you want to simplify complex components by breaking down logic into reusable hooks.









// Important React Hooks — Definitions, Uses & Syntax:

// useState
// - Allows adding local state to functional components.
// - Returns an array with current state and a setter function.
// Syntax:
// const [state, setState] = useState(initialState);




// useEffect
// - Runs side effects after rendering (e.g., API calls, subscriptions, timers).
// - Can mimic lifecycle methods: componentDidMount, componentDidUpdate, componentWillUnmount.
// Syntax:
// useEffect(() => {
//   // side effect code here
//   return () => {
//     // cleanup code here (optional)
//   };
// }, [dependencies]);




// useContext
// - Provides access to React context values without prop drilling.
// Syntax:
// const contextValue = useContext(MyContext);




// useReducer
// - An alternative to useState for managing complex state logic.
// - Useful for state transitions based on actions.
// Syntax:
// const [state, dispatch] = useReducer(reducerFunction, initialState);




// useRef
// - Holds mutable values that persist across renders without causing re-renders.
// - Can access DOM elements directly.
// Syntax:
// const refContainer = useRef(initialValue);




// useMemo
// - Memoizes expensive calculations and returns a cached value unless dependencies change.
// - Helps optimize performance by avoiding unnecessary recalculations.
// Syntax:
// const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);




// Custom Hooks
// - Functions that call other hooks to reuse logic across components.
// - Follow naming convention starting with "use".
// Syntax:
// function useCustomHook() {
//   const [value, setValue] = useState(...);
//   useEffect(() => { ... });
//   return [value, setValue];
// }
