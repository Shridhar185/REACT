
// React Portal
// A React Portal allows you to render a component outside the main React DOM hierarchy, while still keeping its functionality and React context intact.
// ________________________________________
// 🔑 Key Points about React Portals:
// 1.	✅ Portals let you render child elements into a DOM node outside the parent component.
// 2.	✅ Used for modals, tooltips, dialogs, etc., that need to break out of parent styles.
// 3.	✅ Uses ReactDOM.createPortal(child, container) method.
// 4.	✅ Keeps event bubbling and React tree connection intact.
// 5.	✅ Doesn't interfere with React state or context.
// ________________________________________
// 🎯 Why Use React Portal?
// •	To render UI overlays (modals, popups, tooltips) that are not constrained by parent DOM CSS like overflow, z-index, etc.
// •	To avoid CSS conflicts in deeply nested components.
// •	To render components outside the root DOM tree but still managed by React.
// ________________________________________
// 📌 When to Use React Portal?
// •	When component needs to be visually outside its parent hierarchy (e.g., modals, dropdowns).
// •	When dealing with layout issues caused by parent containers (like position: relative, overflow: hidden).
// •	When you need high-level UI elements that should sit on top.



import React from "react";
import ReactDOM from "react-dom";

const Modal = ({ children }) => {
  return ReactDOM.createPortal(
    <div style={{ background: "lightgray", padding: 20 }}>
      {children}
    </div>,
    document.getElementById("modal-root")
  );
};

const App = () => {
  const [show, setShow] = React.useState(false);

  return (
    <div>
      <h1>Simple React Portal Example</h1>
      <button onClick={() => setShow(true)}>Show Modal</button>

      {show && (
        <Modal>
          <p>This content is rendered in a portal!</p>
          <button onClick={() => setShow(false)}>Close</button>
        </Modal>
      )}
    </div>
  );
};

export default App;

