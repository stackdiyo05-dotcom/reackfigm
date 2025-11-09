import React from "react";
import "./Plan.css";
import planImg from "../../assets/images/creat_1.png"; // Rasm joylashuviga moslang

const Plan = () => {
  return (
    <section
      className="plan container"
      style={{ backgroundImage: `url(${planImg})` }}
      aria-label="Create a plan"
    >
      <div className="container">
 <div className="content">
          <h1>Create a plan</h1>
          <p>
            Build a subscription plan that best fits your needs. We offer an assortment of 
            the best artisan coffees from around the globe delivered fresh to your door.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Plan;
