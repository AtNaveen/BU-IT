import Index from './index';
import Staff from './Staff/Staff.jsx'
import Student from './Student/Student.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

  return (
    <div >
    <BrowserRouter>
     <Index /> 
    </BrowserRouter>
    </div>
  )
}

export default App;
