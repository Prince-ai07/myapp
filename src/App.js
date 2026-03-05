import './App.css';
import Contactus from './components/Contactus';
import Fifthcomponent from './components/Fifthcomponent';
import Firstcomponent from './components/Firstcomponent';
import Fourthcomponent from './components/Fourthcomponent';
import Help from './components/Help';
import Secondcomponent from './components/Secondcomponent';
import Sixthcomponent from './components/Sixthcomponent';
import Thirdcomponent from './components/Thirdcomponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to learning react js</h1>
        <h2>React is fun</h2>

       
      </header>
       {/* Below we render/display/show our components */}
        <Firstcomponent/>
        <Secondcomponent/>
        <Contactus/>
        <Help/>
        <Thirdcomponent/>
        <Fourthcomponent/>
        <Fifthcomponent/>
        <Sixthcomponent/>

    </div>
  );
}

export default App;

// jsx - javascript, html, css code in one file

// Create two other components i.e Contactus and Help components and style them with your own content and render them on App.js component.
// npm start => node package module
// npx       => node package execute

// App.js is our root component