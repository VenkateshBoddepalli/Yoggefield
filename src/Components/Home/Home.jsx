import React, { useEffect, useState } from "react";
import "./Home.css";
import Slideshow from "../Sliders/Slideshow.jsx";
import InfiniteLights from "../../InfiniteLights.jsx";
import Navbar from "../../Components/Navbar/Navbar.jsx";
const Home = () => {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home">
      {showIntro ? (
        <div className="intro-screen">
          {/* Background Animation */}
          <InfiniteLights />

          {/* Text Overlay */}
          <div className="intro-content">
            <p className="welcome">Welcome to</p>
            <h4 className="title">Step into the future of Ads motion </h4>
          </div>
        </div>
      ) : (
        <>
          <Navbar />
          <Slideshow />
        </>
      )}
    </div>
  );
};

export default Home;
