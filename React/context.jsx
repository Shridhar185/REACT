import React, { createContext, useContext } from 'react';

// createContext: Creates a Context object to share data globally without passing props manually at every level
const UserContext = createContext();


function Parent() {
  // This is the data we want to share deeply in the component tree
  const user = { name: "Shridhar" };

  return (
    // UserContext.Provider: Provides the context value (user) to all child components
    <UserContext.Provider value={user}>
      <Intermediate />  {/* Intermediate component does not need the user data */}
    </UserContext.Provider>
  );
}


function Intermediate() {
  // This component just passes along the component tree,
  // it does not have to deal with user data
  return <DeepChild />;
}


function DeepChild() {
  // useContext: Hook to consume the nearest current context value for UserContext
  const user = useContext(UserContext);
  return <h1>Hello, {user.name}!</h1>;  // Display user name
}
