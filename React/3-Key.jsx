// Key Attribute in React
// The key is a unique identifier assigned to each element in a list to help React track element identity between renders.
// •	key must be unique among siblings in the list.
// •	The key attribute in React is a special attribute used when rendering lists of elements or components.
// •	It helps React identify which items have changed, been added, or removed, allowing for efficient re-rendering.
// •	It does not get passed as a prop to the component.
// •	Helps React optimize rendering by identifying items that changed.
// •	Avoid using index as a key if items can be reordered or deleted.
// Performance: Helps React optimize rendering by reusing components and avoiding unnecessary DOM updates.
// Consistency: Prevents UI bugs during dynamic updates like adding, removing, or reordering items.



// Important Notes About key
// Do NOT use array index as key if items can be reordered, added, or removed. This can cause bugs and React may confuse different elements.
// Always use a unique stable identifier from your data (like an id or a unique string).
// The key attribute is used internally by React and is not passed as a prop to the component.



// You can use index as key ONLY when:
// The list is static and never changes — no items are added, removed, or reordered.
// The list is fixed (never filtered or sorted) during the component’s lifecycle.
// The list items do not have a unique id or other stable identifier.
// You’re rendering a simple, short list for quick UI mockups or demos.





// 1. Simple list with unique keys from array items:

const ShoppingList = ({ items }) => {
  return (
    <ul>
      {items.map(item => (
        <li key={item}>{item}</li>  // use unique item string as key
      ))}
    </ul>
  );
};

const App = () => {
  const groceries = ['broccoli', 'carrots', 'chicken', 'garlic'];
  return <ShoppingList items={groceries} />;
};








// ✅ 2. Using index as key because fruits don't have unique identifiers

import React from 'react';
const ItemList = () => {
  const fruits = ["Apple", "Banana", "Apple"];

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
};

export default ItemList;





// 3. Problem with index keys across multiple lists:
//  both lists have keys 0, 1, 2, which overlap and cause React to mix up elements.
const ShoppingList2 = () => {
  const vegetables = ['broccoli', 'carrots', 'garlic'];
  const meats = ['chicken', 'beef'];

  return (
    <ul>
      {/* Index keys repeated in both lists — React gets confused */}
      {vegetables.map((veg, idx) => (
        <li key={idx}>{veg}</li>
      ))}
      {meats.map((meat, idx) => (
        <li key={idx}>{meat}</li>
      ))}
    </ul>
  );
};






// 4. Fix: Use unique keys from data (like item names):
const ShoppingList3 = () => {
  const vegetables = ['broccoli', 'carrots', 'garlic'];
  const meats = ['chicken', 'beef'];

  return (
    <ul>
      {vegetables.map(veg => (
        <li key={veg}>{veg}</li>  // unique keys
      ))}
      {meats.map(meat => (
        <li key={meat}>{meat}</li>  // unique keys
      ))}
    </ul>
  );
};






















