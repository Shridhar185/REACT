// Props 
// Props are short for "properties" and are used to pass data from one component to another, typically from a parent to a child component.

// •	Immutable (read-only) inside the receiving component.
// •	Passed as attributes to child components.
// •	Props can be of any data type (string, number, object, array, function, etc.).
// •	Help make components reusable and dynamic.
// •	Cannot be changed by the child component receiving them.
// •	Help identify unique list items with the key prop.
// •	Can be destructured in function parameters.
// •	To maintain a unidirectional data flow (top → down).





// 1. Passing Props to Child Components
// Pass data as attributes from a parent component to a child component.
function Child(props) {
  return <h1>Hello, {props.name}!</h1>;
}
function Parent() {
  return <Child name="Shridhar" />;
}



// 1B. Passing Multiple Props to Child
// Child receives multiple props like name and age as attributes.

function Child(props) {
  return (
    <>
      <h1>Hello, {props.name}!</h1>
      <h1>User: {props.name}, Age: {props.age}</h1>
    </>
  );
}
function Parent() {
  return <Child name="Alex" age={25} />;
}






// 2. Destructuring Props in Functional Components
// Extract props directly in the function parameter for cleaner syntax.
// Just remember that it’s a javascript variable so make sure it’s wrapped in curly braces {}.
function Child({ name, age }) {
  return <p>{name} is {age} years old.</p>;
}
function Parent() {
  return <Child name="Alex" age={25} />;
}



// 3. Using Default Props
// Provide default values for props if none are passed (via default parameters).
function Child({ name = 'Guest' }) {
  return <h1>Welcome, {name}!</h1>;
}



// 4. Passing Functions as Props (Callbacks)
// Pass event handlers or callbacks from parent to child.
function Child({ onClick }) {
  return <button onClick={onClick}>Click me</button>;
}
function Parent() {
  const handleClick = () => alert('Button clicked!');
  return <Child onClick={handleClick} />;
}



// 5. Passing JSX or Components as Props
// Send JSX elements or other components as props for flexible composition.
function Layout({ header, content }) {
  return (
    <div>
      <header>{header}</header>
      <main>{content}</main>
    </div>
  );
}
function Parent() {
  return (
    <Layout
      header={<h1>Title</h1>}
      content={<p>This is the main content.</p>}
    />
  );
}



// 6. Using props.children for Nested Content
// Receive nested components or elements inside the opening and closing tags.
function Wrapper({ children }) {
  return <div className="wrapper">{children}</div>;
}
function Parent() {
  return (
    <Wrapper>
      <p>This is inside the wrapper</p>
    </Wrapper>
  );
}



// 7. Passing Props in Class Components
// Access props via this.props inside class component methods.
class Child extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}



// 8. Spreading Props
// Pass all props from one component to another using the spread operator.
function Button(props) {
  return <button {...props}>{props.label}</button>;
}
function Parent() {
  return <Button label="Submit" onClick={() => alert('Submitted')} />;
}



// 9. Conditional Rendering Based on Props
// Render different UI depending on prop values.
function Greeting({ isLoggedIn }) {
  return isLoggedIn ? <h1>Welcome back!</h1> : <h1>Please sign in.</h1>;
}
const App = () => {
	return (
		<>
			<Greeting isLoggedIn={true}/> // <h1> Hello World! </h1>
			<Greeting isLoggedIn={false}/> // <p> Hello World! </p>
		</>
	)
}