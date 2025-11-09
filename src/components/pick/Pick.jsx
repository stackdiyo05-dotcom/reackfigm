import React from "react";
import "./Pick.css";

const steps = [
  {
    number: "01",
    title: "Pick your coffee",
    text: "Select from our evolving range of artisan coffees. Our beans are ethically sourced and we pay fair prices for them. There are new coffees in all profiles every month for you to try out."
  },
  {
    number: "02",
    title: "Choose the frequency",
    text: "Customize your order frequency, quantity, even your roast style and grind type. Pause, skip or cancel your subscription with no commitment through our online portal."
  },
  {
    number: "03",
    title: "Receive and enjoy!",
    text: "We ship your package within 48 hours, freshly roasted. Sit back and enjoy award-winning world-class coffees curated to provide a distinct tasting experience."
  }
];

const Pick = () => {
  return (
    <section className="pick container" aria-label="Steps to order coffee">
      
        <div className="steps-wrapper" data-aos="fade-up" data-aos-duration="900">
          <div className="progress-line"></div>

          {steps.map((step, index) => (
            <article className="step" key={index}>
              <div className="circle"></div>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      
    </section>
  );
};
export default Pick;
