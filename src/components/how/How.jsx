import React, { useState } from "react";
import "./How.css";

const stepsData = [
  {
    number: "01",
    title: "Pick your coffee",
    desc: "Select from our evolving range of artisan coffees. Our beans are ethically sourced and we pay fair prices for them. There are new coffees in all profiles every month for you to try out."
  },
  {
    number: "02",
    title: "Choose the frequency",
    desc: "Customize your order frequency, quantity, even your roast style and grind type. Pause, skip or cancel your subscription with no commitment through our online portal."
  },
  {
    number: "03",
    title: "Receive and enjoy!",
    desc: "We ship your package within 48 hours, freshly roasted. Sit back and enjoy award-winning world-class coffees curated to provide a distinct tasting experience."
  }
];

const How = () => {
  const [activeStep, setActiveStep] = useState(null);

  const handleCircleClick = (index) => {
    setActiveStep(index);
  };

  const handleButtonClick = () => {
    if (activeStep !== null) {
      alert(`You selected step ${stepsData[activeStep].number}: ${stepsData[activeStep].title}`);
    } else {
      alert("Please select a step first!");
    }
  };

  return (
    <section className="how-it-works">
      <div className="container">
        <h2>How it works</h2>
        <div className="steps">
          <div className="progress-line"></div>
          {stepsData.map((step, index) => (
            <div key={index} className={`step ${activeStep === index ? "active" : ""}`}>
              <div
                className="circle"
                onClick={() => handleCircleClick(index)}
              ></div>
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
        <button className="btn" onClick={handleButtonClick}>
          Create your plan
        </button>
      </div>
    </section>
  );
};

export default How;
