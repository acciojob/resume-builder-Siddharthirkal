import React from "react";
import { useSelector } from "react-redux";

import Profile from "./Profile";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Social from "./Social";
import Navigation from "./Navigation";

function App() {
  const step = useSelector((state) => state.step);

  const renderStep = () => {
    switch (step) {
      case 1: return <Profile />;
      case 2: return <Education />;
      case 3: return <Skills />;
      case 4: return <Projects />;
      case 5: return <Social />;
      default: return <Profile />;
    }
  };

  return (
    <div>
      {renderStep()}
      <Navigation />
    </div>
  );
}

export default App;