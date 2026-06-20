import React from 'react';
import Home from './Home';
import About from './About';
import Collections from './Collections';
import ProjectsContact from './ProjectsContact';
import ScrollToTop from './ScrollToTop';

function App() {
  return (
    <div>
      <Home />
      
      <Collections />
      <About />
      <ProjectsContact />
      <ScrollToTop />
    </div>
  );
}

export default App;