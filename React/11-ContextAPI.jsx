


// What is React Context API?
// React Context API is a built-in feature of React that allows you to share data (state, functions, or any value) between components without having to pass props manually at every level (avoiding prop drilling). It helps when many components at different nesting levels need access to the same data.

// Why use Context API?
// Avoid Prop Drilling: Passing props down multiple nested components can become cumbersome and hard to maintain.
// Global State Management (lightweight): Useful for themes, user authentication info, language settings, etc.
// Simplifies sharing data: You can share data or functions globally across your component tree.

// How React Context Works?
// Create Context
// Use React.createContext() to create a Context object.

// Provider Component
// Wrap the part of your component tree where you want the context to be accessible with <Context.Provider>.
// The provider component accepts a value prop that holds the data you want to share.

// Consumer / useContext Hook
// Components inside the Provider can consume the context using:
// <Context.Consumer> component (legacy method), or
// useContext(Context) hook (recommended for functional components).

// Key Concepts:
// Context Object: Created via React.createContext().
// Provider: Wraps components and passes the value.
// Consumer / useContext: Access the value inside components.



import React, { createContext, useContext } from "react";

// 1. Create a Context object
const UserContext = createContext();

// 2. Create components that will consume this context

// Component C - consumes context using useContext hook
const ComponentC = () => {
  const user = useContext(UserContext);
  return (
    <div>
      <h3>Component C</h3>
      <p>User Name: {user.name}</p>
      <p>User Role: {user.role}</p>
    </div>
  );
};

// Component B - intermediate component
const ComponentB = () => {
  return (
    <div>
      <h3>Component B</h3>
      <ComponentC />
    </div>
  );
};

// Component A - intermediate component
const ComponentA = () => {
  return (
    <div>
      <h3>Component A</h3>
      <ComponentB />
    </div>
  );
};

// 3. Context Provider wraps components where data should be accessible
const App = () => {
  const user = {
    name: "Shridhar",
    role: "Developer",
  };

  return (
    <UserContext.Provider value={user}>
      <div>
        <h2>React Context API Example</h2>
        <ComponentA />
      </div>
    </UserContext.Provider>
  );
};

export default App;
