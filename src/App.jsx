import React from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Programs from "./components/Programs/Programs.jsx";
import Title from "./components/Title/title.jsx";
import About from "./components/About/About.jsx";
import Campus from "./components/Campus/Campus.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import "./index.css";
import VideoPlayer from "./components/VideoPlayer/VideoPlayer.jsx";

const App = () => {

  const [playState, setPlayState] = React.useState(false);


  return (
    <div>
      <Navbar />
      <Hero id="hero" />
      <div className="container" id="program">
        <Title subtitle='Our Programs' title='What We Offer' />
        <Programs />
        <About setPlayState={setPlayState} />
        <Title subtitle='Gallery' title='Campus Photos' />
        <Campus />
        <Title subtitle='Testimonials' title='What Student Say' />
        <Testimonials />
        <Title subtitle='Contact' title='Get In Touch' />
        <Contact />
        <Footer />
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState} />
    </div>
  );
};

export default App;