import React, { useEffect } from 'react'
import NavBar from './Components/NavBar'
import Footer from './Components/Footer'
import CustomCursor from './Components/CustomCursor'
import { animate } from 'framer-motion'
import MiddleSection from './Components/MiddleSection'

const App = () => {
  useEffect(() => {
    const smoothScrollToTop = () => {
      animate(window.scrollY, 0, {
        duration: 1.2,
        ease: "easeInOut",
        onUpdate: (latest) => window.scrollTo(0, latest),
      });
    };

    smoothScrollToTop();
    window.addEventListener("pageshow", smoothScrollToTop);

    return () => window.removeEventListener("pageshow", smoothScrollToTop);
  }, []);
  return (
    <div>
      <NavBar/>
      <MiddleSection/>
      <Footer/>
      <CustomCursor/>
    </div>
  )
}

export default App