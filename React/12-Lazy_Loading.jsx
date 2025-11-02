// Lazy Loading
// Definition:
// Lazy loading is a technique in web development where components or resources (like images, scripts, or modules) are loaded only when they are needed or about to enter the viewport, instead of loading everything upfront. This improves initial load time and overall performance.
// ________________________________________
// Key Points:
// •	Loads components or resources on demand rather than all at once.
// •	Helps reduce the initial bundle size and speeds up the first load.
// •	Improves user experience by delivering faster page rendering.
// •	Commonly used with images, routes, or heavy components.
// •	Supported natively in React using React.lazy() and Suspense.
// •	Works well for large applications with many routes or components.
// ________________________________________
// Why Use Lazy Loading?
// •	To optimize performance by decreasing initial load time.
// •	To save bandwidth, especially for users with slow connections.
// •	To improve perceived responsiveness by loading critical UI first.
// •	To avoid rendering components or resources the user might never see.
// ________________________________________
// When to Use Lazy Loading?
// •	When your app has large components or pages that aren’t immediately visible.
// •	For route-based code splitting in single-page applications (SPAs).
// •	When loading heavy images or media that aren’t needed upfront.
// •	To defer loading third-party libraries until necessary.




import React, { Suspense, lazy } from "react";

// Lazy-loaded component using React.lazy with dynamic import
const LazyComponent = lazy(() =>
  // Simulate dynamic import with a Promise resolving a component
  new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        default: () => <div>This component is loaded lazily!</div>,
      });
    }, 2000); // simulate 2 seconds loading delay
  })
);

const App = () => {
  return (
    <div>
      <h1>React Lazy Loading Example</h1>

      {/* Suspense fallback shown while LazyComponent loads */}
      <Suspense fallback={<div>Loading component...</div>}>
        <LazyComponent />
      </Suspense>
    </div>
  );
};

export default App;
