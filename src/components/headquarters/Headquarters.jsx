import React from "react";
import ukImg from "../../assets/images/image.png";
import canadaImg from "../../assets/images/image.png";
import australiaImg from "../../assets/images/image.png";
import "./Headquarters.css";

const Headquarters = () => {
  const locations = [
    {
      img: ukImg,
      country: "United Kingdom",
      address: `68 Asfordby Rd
Alcaston
SY6 1YA
+44 1241 918425`,
    },
    {
      img: canadaImg,
      country: "Canada",
      address: `1528 Eglinton Avenue
Toronto
Ontario M4P 1A6
+1 416 485 2997`,
    },
    {
      img: australiaImg,
      country: "Australia",
      address: `36 Swanston Street
Kewell
Victoria
+61 4 9928 3629`,
    },
  ];

  return (
    <section className="headquarters">
      <div className="container">
        <h3>Our headquarters</h3>
        <div className="states">
          {locations.map((loc, index) => (
            <div className="state" key={index}>
              <div className="state-img">
                <img src={loc.img} alt={loc.country} />
              </div>
              <h4>{loc.country}</h4>
              <p>{loc.address}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Headquarters;
