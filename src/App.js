import './App.css';
import Contactus from './components/Contactus';
import Fifthcomponent from './components/Fifthcomponent';
import Firstcomponent from './components/Firstcomponent';
import Fourthcomponent from './components/Fourthcomponent';
import Help from './components/Help';
import Notfound from './components/Notfound';
import Secondcomponent from './components/Secondcomponent';
import Sixthcomponent from './components/Sixthcomponent';
import Thirdcomponent from './components/Thirdcomponent';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
   <Router>
     <div className="App">

      <nav>
        <Link to="/first" className='navlinks'>First</Link>
        <Link to="/second" className='navlinks'>Second</Link>
        <Link to="/third" className='navlinks'>Third</Link>
        <Link to="/fourth" className='navlinks'>Fourth</Link>
        <Link to="/fifth" className='navlinks'>Fifth</Link>
        <Link to="/sixth" className='navlinks'>Sixth</Link>
        <Link to="/help" className='navlinks'>Help</Link>
        <Link to="/contactus" className='navlinks'>Contactus</Link>
        
      </nav>
      <header className="App-header">
        <h1>Welcome to learning react js</h1>
        <h2>React is fun</h2>

       
      </header>
       {/* Below we render/display/show our components */}
       <Routes>
        <Route path="/first" element={<Firstcomponent />} />
        <Route path="/second" element={<Secondcomponent />} />
        <Route path="/third" element={<Thirdcomponent />} />
        <Route path="/fourth" element={<Fourthcomponent />} />
        <Route path="/fifth" element={<Fifthcomponent />} />
        <Route path="/sixth" element={<Sixthcomponent />} />
        <Route path="/help" element={<Help/>} />
        <Route path="/contactus" element={<Contactus/>} />
        <Route path='*' element={<Notfound/>} />

       </Routes>
       

    </div>
   </Router>
  );
}

export default App;

// jsx - javascript, html, css code in one file

// Create two other components i.e Contactus and Help components and style them with your own content and render them on App.js component.
// npm start => node package module
// npx       => node package execute

// App.js is our root component