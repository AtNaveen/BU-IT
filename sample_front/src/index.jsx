import Header from './Header/header';
import Home from './Home/Home.jsx';
import Help from './Help/Help.jsx';
import About from './About/About.jsx'
import Staff from './Staff/Staff.jsx'
import Student from './Student/Student.jsx'
import Contact from './Contact/Contact.jsx'
import {Routes, Route } from 'react-router-dom';
import Login from '/Login/Login.jsx';

function Index() {

  return (
    <>
    <Header />
    <Routes>
     <Route path='/' element={<Home />} />
     <Route path='/home' element={<Home />} />
     <Route path='/Contact' element={<Contact />} />
     <Route path='/About' element={<About />} />
     <Route path ='/Help' element={<Help />} />
     <Route path ='/login' element={<Login />} />
     <Route path ='/staff' element={<Staff />} />
     <Route path ='/student' element={<Student />} />
     </Routes>
    </>
  )
}

export default Index;
