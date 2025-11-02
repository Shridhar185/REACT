/* 

React
React is a JavaScript library used to build user interfaces (UIs), especially single-page applications (SPAs) where the page does not reload while navigating.
•	Created by Facebook.
•	It helps in building fast, interactive, and component-based web apps.
•	React uses JSX, which lets you write HTML in JavaScript.
•	Virtual DOM improves performance by updating only what's needed.
•	React supports both functional and class components (functional is preferred today).
•	State and Props are used to manage and pass data in components.
•	React is declarative, meaning you describe what UI should look like, not how to build it.
•	React can be used for web, mobile (React Native), and even desktop apps.

Working of React (React Rendering Process)
1.	You write components using JavaScript and JSX — a syntax that looks like HTML. Each component returns some UI.
2.	React uses the ReactDOM.render() method to display the component on the web page.
3.	When rendering, React first creates a Virtual DOM — a lightweight in-memory representation of the real DOM.
4.	If the user interacts with the app (e.g., clicks a button), the component’s state or props are updated.
5.	React rebuilds the Virtual DOM with the new state or props and compares it with the previous Virtual DOM using a diffing algorithm.
6.	It identifies exactly what changed and efficiently updates only those changed parts of the actual DOM — this process is called Reconciliation.
7.	The updated UI is shown automatically without reloading the page, providing a fast and smooth user experience.
8.	Whenever the component’s state or props change again, the process repeats from step 5 to keep the UI in sync.


 */







// React Element Tags
// Single tag elements like the img element and the br element must be closed like so
// <img src="my-image-source.jpeg" />
// <br />



// React Element Attributes
// React elements have different attributes compares to their HTML counterparts. Since JSX is still javascript, we use camelcase.
// ass is a protected keyword in javascript (creating classes) so the HTML class attribute in JSX is className.
// <div className="my-container">
//      <img className="my-container-image" src="my-image.jpeg"/>
// </div>



// React Elements Embedded Javascript
// The power of JSX is that it’s javascript and HTML. 
// This means you can write javascript to render different attributes directly in your javascript using curly braces {} .
// const divClass = "my-div-class"
// <div className={divClass}></div>




// React Element Inline Styles
// React elements just like HTML elements can use the style attribute, but you pass them as javascript objects instead of double quote strings.
// In HTML:  <h1 style="color:blue;text-align:center">This is a header</h1>
// In JSX :  <h1 style={{ color: 'blue', textAlign: 'center' }}>This is a header</h1>



// React Fragments
// React has a special element called a fragment. 
// It’s a special element that doesn’t actually render into the DOM, but can act as a parent to a group of elements.
import { Fragment } from 'react'
<Fragment>
	<h1> My H1 </h1>
	<p> My Paragraph </p>
</Fragment>
// If you don’t want to import Fragment from the React library, you can also use <> .
{/* <>
	    <h1> My H1 </h1>
	    <p> My Paragraph </p>
    </>
 */}





// React Components
// Components are the building blocks of your web application. 
// We use them to organize groups of React elements together so they’re reusable. 
// There are two kinds of components, class components and functional components.
// They both follow the same two rules:
// Component names must be capitalized i.e. MyComponent instead of myComponent
// They must return JSX, more specifically one parent level JSX element (more on this later).









