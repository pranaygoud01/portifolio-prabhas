import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Body from './components/Body';
import Experiencebar from './components/Experiencebar';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Certificates from './components/Certificates';
import Footer from './components/Footer';
function App() {
  let navTag=['Home','Projects','Certificates','Blogs','Contact Us'];
  let footer=['• Linkedin','• Github','• Instagram','• Blogs','• Contact'];
  return (
    <div>
   <Navbar Navtag={navTag}></Navbar>
   <Body></Body>
   <br/>
   <Experiencebar></Experiencebar>
   <br/>
   <Projects></Projects>
   <br/>
   <Blog></Blog>
   <br/>
   <Certificates/>
   <br/>
   <Footer items={footer}/>
 </div>
  );
}

export default App;
