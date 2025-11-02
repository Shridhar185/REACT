// useContext Hook  
// •	useContext is a React Hook that allows you to use values from a Context directly in any functional component.
// •	It removes the need to pass data manually through multiple levels of components (no prop drilling).
// •	Works with createContext() and <Context.Provider>.
// •	Returns the current value from the nearest <Provider>.
// •	Automatically re-renders the component when the context value changes.
// •	Only works inside functional components (not outside or in regular JS).
// ________________________________________
// ✅ When to Use:
// •	When you have shared data that many components need access to.
// •	When passing props becomes too deep or complex.
// •	When you want to implement global state, like:
//          Logged-in user info
//          Theme (light/dark)
//          Language preference
//          Cart data in an e-commerce app
// ________________________________________
// 🔍 Why to Use:
// •	Avoids prop drilling — no need to pass props through multiple components.
// •	Makes code cleaner, shorter, and easier to manage.
// •	Centralizes data that is used by multiple parts of your app.
// •	Helps keep components less tightly coupled.







import React, { createContext, useContext } from "react";

// 1. Create the Context
const UserContext = createContext();

// 3. Nested component consuming the context
const ComponentB = () => {
  const user = useContext(UserContext); // Consume context

  return (
    <div>
      <h2>User Info</h2>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
    </div>
  );
};

// 2. Intermediate component that calls ComponentB
const ComponentA = () => {
  return <ComponentB />;
};

// 4. App component providing the context and rendering ComponentA
const App = () => {
  const user = { name: "Shridhar", role: "Developer" };

  return (
    <UserContext.Provider value={user}>
      <ComponentA />
    </UserContext.Provider>
  );
};

export default App;
