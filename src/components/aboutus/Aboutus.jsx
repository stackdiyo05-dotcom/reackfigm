import React from "react";
import "./Aboutus.css";

// Rasm import
import about_1 from "../../assets/images/abuot_1.png";

const AboutUs = () => {
  return (
    <section className="about_us">
      <div
        className="container"
        style={{ backgroundImage: `url(${about_1})` }}
      >
        <h1>About Us</h1>
        <p>
          Coffeeroasters began its journey of exotic discovery in 1999,
          highlighting stories of coffee from around the world. We have since
          been dedicated to bring the perfect cup - from bean to brew - in
          every shipment.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
