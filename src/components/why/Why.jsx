import React from "react";
import "./Why.css";

// Images import
import img8 from "../../assets/images/home_8.png";
import img9 from "../../assets/images/home_9.png";
import img10 from "../../assets/images/home_10.png";

const Why = () => {
  const features = [
    {
      img: img8,
      title: "Best quality",
      desc: "Discover an endless variety of the world’s best artisan coffee from each of our roasters."
    },
    {
      img: img9,
      title: "Exclusive benefits",
      desc: "Special offers and swag when you subscribe, including 30% off your first shipment."
    },
    {
      img: img10,
      title: "Free shipping",
      desc: "We cover the cost and coffee is delivered fast. Peak freshness: guaranteed."
    },
  ];

  return (
    <section className="why">
      <div className="container">
        <h2>Why choose us?</h2>
        <h4>
          A large part of our role is choosing which particular coffees will be featured 
          in our range. This means working closely with the best coffee growers to give 
          you a more impactful experience on every level.
        </h4>
        <div className="choose">
          {features.map((feature, index) => (
            <div key={index} className="best">
              <img src={feature.img} alt={feature.title} />
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Why;
