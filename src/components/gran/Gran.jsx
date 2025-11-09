import React from "react";
import "./Gran.css";


// Images import
import bgImage from "../../assets/images/home_22.png";
import home4 from "../../assets/images/home_4.png";
import home5 from "../../assets/images/home_5.png";
import home6 from "../../assets/images/home_6.png";
import home7 from "../../assets/images/home_7.png";

const Gran = () => {
  const coffees = [
    { img: home4, title: "Gran Espresso", desc: "Light and flavorful blend with cocoa and black pepper for an intense experience" },
    { img: home5, title: "Planalto", desc: "Brazilian dark roast with rich and velvety body, and hints of fruits and nuts" },
    { img: home6, title: "Piccollo", desc: "Mild and smooth blend featuring notes of toasted almond and dried cherry" },
    { img: home7, title: "Danche", desc: "Ethiopian hand-harvested blend densely packed with vibrant fruit notes" },
  ];
  
  return (
    <section className="gran">
      <div className="container">

        {/* COLLECTION END TYPE ICHIGA KIRDI */}
        <div className="type">

          <div
            className="collection"
            style={{ backgroundImage: `url(${bgImage})` }}
          ></div>

          {coffees.map((coffee, index) => (
            <div key={index} className="type-child">
              <img src={coffee.img} alt={coffee.title} />
              <h3>{coffee.title}</h3>
              <p>{coffee.desc}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Gran;
