// useEffect
// •	useEffect is a React Hook that lets you perform side effects in functional components.
// •	Side effects include things like fetching data, setting up subscriptions, or manually changing the DOM — basically, tasks that happen after rendering.
// ________________________________________
// 🔹 Key Points about useEffect
// •	Runs after the component renders (or re-renders).
// •	Can run once, on every render, or only when specific data changes, depending on how you use it.
// •	Takes two arguments:
//          1. A function where you put your side-effect code.
//          2. A dependency array that tells React when to run the effect.
// •	Can return a cleanup function to clean up things like timers or subscriptions before the component unmounts or before the effect runs again.

// 🔹 Dependency Array in useEffect
// •	Purpose: It tells React when to run the effect — only if the values inside the array change between renders.
// •	If the array is empty [], the effect runs only once after the first render.
// •	No array: The effect runs after every render (which can be inefficient).
// •	If the array has variables [var1, var2], the effect runs only when those variables change.
// •	You should include all variables used inside the effect in the array to keep it updated correctly.
// •	Missing dependencies can cause bugs or outdated values inside the effect.


// ________________________________________
// 🔹 Why Use useEffect?
// •	To handle actions that need to happen outside of rendering, like fetching data from an API.
// •	To synchronize component state with external systems (e.g., browser APIs).
// •	To run code in response to changes in data or props.
// •	To clean up resources (like timers, event listeners) when the component is no longer needed.
// ________________________________________
// 🔹 When to Use useEffect?
// •	When fetching data from a server after the component loads.
// •	When subscribing to events or setting timers.
// •	When you want to run code after the component updates.
// •	When cleaning up resources before the component unmounts.






// 1. useEffect with no dependencies (runs after every render)
useEffect(() => {
  console.log("Effect runs after every render");
});






// 2. useEffect with empty dependency array (runs once on mount)
useEffect(() => {
  console.log("Effect runs once after component mounts");

  // Define async function inside useEffect
  const fetchData = async () => {
    try {
      const res = await fetch("https://api.example.com/data");
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  fetchData();
  // Cleanup function (runs on unmount)
  return () => {
    console.log("Cleanup on unmount");
  };
}, []);






// 3. useEffect with specific dependencies (runs when dependencies change)
useEffect(() => {
  console.log(`Count changed to ${count}`);

  // For example, update document title based on count
  document.title = `Count: ${count}`;
}, [count]);





// 4. useEffect with multiple dependencies (runs when any dependency changes)
useEffect(() => {
  if (data && count > 0) {
    console.log("Data or count changed, and count is positive");
    // Do something with data and count
  }
}, [data, count]);
