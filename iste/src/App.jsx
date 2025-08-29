import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Page from './page';
import About from './about';
function App () {
  return ( 
    <Router>
      <Routes>
      <Route path='/' element={<Page/>}/> 
      <Route path='/about' element={<About/>}/>
      </Routes>
    </Router>
   );
}

export default App ;