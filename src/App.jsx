import { useState } from "react";
import "./App.css";
import Navbar from "./component/Navbar";
import AnimatedBackground from "./component/AnimatedBackground";
import HeroSection from "./component/HeroSection";
import WhatIBring from "./component/WhatIBring";
import FeaturedProject from "./component/FeaturedProject";
import DeveloperJourney from "./component/DeveloperJourney";
import InteractiveTerminal from "./component/InteractiveTerminal";
import ContactSection  from "./component/ContactSection";
import Footer from "./component/Footer";
import SkillsSection from "./component/SkillsSection";

function App() {
  const [count, setCount] = useState(0);

  return (
      <div className="min-h-screen relative">
        <AnimatedBackground />
        <Navbar />
        <main className="relative z-10">
         <HeroSection />
      <WhatIBring />
        <SkillsSection />
        <FeaturedProject />
        <DeveloperJourney />
        <InteractiveTerminal />
       <ContactSection />
        </main>
        <Footer  />
      </div>
  
  );
}

export default App;
