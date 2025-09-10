import React from 'react';
import About from './About';
import Education from './Education';
import Techskills from './Techskills';
import Footer from './Footer';
import RecentWork from './RecentWork';

 export const Home = () => {
    return (
        <>
        <div className="py-28 bg-gray-900 -z-30">
            <About/>
        </div>
        <Education/>
        <Techskills/>
        <RecentWork/>
        <Footer/>
        
      </>
    )
}


export default Home