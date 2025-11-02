// Prop Drilling
// Prop drilling is the process of passing props through multiple intermediate components just to get data to a deeply nested child component. 
// This can make the code verbose, harder to maintain, and less readable because many components in between don’t necessarily need the data but still have to pass it along.
// ________________________________________
// How to Avoid Prop Drilling
// 1.	Context API
// Use React’s Context API to create a global-like data store that any component in the tree can access without passing props down manually at every level.
// 2.	State Management Libraries
// Use libraries like Redux, MobX, or Zustand for managing state globally and accessing it from any component without prop drilling.
// 3.	Component Composition
// Design components to pass only necessary data to immediate children or combine components differently to reduce levels.
// 4.	Hooks for Shared Logic
// Use custom hooks to encapsulate shared logic and data fetching rather than passing data through many layers.








// PropDrillingExample.jsx
import React from "react";

const ComponentC = ({ user }) => {
  return (
    <div>
      <h3>Component C (Prop Drilling)</h3>
      <p>User Name: {user.name}</p>
      <p>User Role: {user.role}</p>
    </div>
  );
};

const ComponentB = ({ user }) => {
  return (
    <div>
      <h3>Component B (Prop Drilling)</h3>
      <ComponentC user={user} />
    </div>
  );
};

const ComponentA = ({ user }) => {
  return (
    <div>
      <h3>Component A (Prop Drilling)</h3>
      <ComponentB user={user} />
    </div>
  );
};

const PropDrillingExample = () => {
  const user = { name: "Shridhar", role: "Developer" };

  return (
    <div>
      <h2>Normal Prop Drilling Example</h2>
      <ComponentA user={user} />
    </div>
  );
};

export default PropDrillingExample;





