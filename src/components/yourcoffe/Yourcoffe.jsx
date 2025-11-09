import React, { useState } from "react";
import "./Yourcoffe.css";

const stepsList = ["Preferences", "Bean Type", "Quantity", "Grind Option", "Deliveries"];

const coffeeQuestions = [
  {
    question: "How do you drink your coffee?",
    options: [
      { title: "Capsule", desc: "Compatible with Nespresso systems and similar brewers." },
      { title: "Filter", desc: "For pour over or drip methods like Aeropress, Chemex, and V60." },
      { title: "Espresso", desc: "Dense and finely ground beans for an intense, flavorful experience." }
    ]
  },
  {
    question: "What type of coffee?",
    options: [
      { title: "Single Origin", desc: "Distinct, high quality coffee from a specific family-owned farm." },
      { title: "Decaf", desc: "Just like regular coffee, except the caffeine has been removed." },
      { title: "Blended", desc: "Combination of two or three dark roasted beans of organic coffees." }
    ]
  },
  {
    question: "How much would you like?",
    options: [
      { title: "250g", desc: "Perfect for the solo drinker. Yields about 12 delicious cups." },
      { title: "500g", desc: "Perfect option for a couple. Yields about 40 delectable cups." },
      { title: "1000g", desc: "Perfect for offices and events. Yields about 90 delightful cups." }
    ]
  },
  {
    question: "Want us to grind them?",
    options: [
      { title: "Wholebean", desc: "Best choice if you cherish the full sensory experience." },
      { title: "Filter", desc: "For drip or pour-over coffee methods such as V60 or Aeropress." },
      { title: "Cafetiére", desc: "Course ground beans specially suited for french press coffee." }
    ]
  },
  {
    question: "How often should we deliver?",
    options: [
      { title: "Every week", desc: "$7.20 per shipment. Includes free first-class shipping." },
      { title: "Every 2 weeks", desc: "$9.60 per shipment. Includes free priority shipping." },
      { title: "Every month", desc: "$12.00 per shipment. Includes free priority shipping." }
    ]
  }
];
const Yourcoffe = () => {
  const [selections, setSelections] = useState({});
  const [showModal, setShowModal] = useState(false);
  const handleCardClick = (questionIndex, option) => {
    setSelections({ ...selections, [questionIndex]: option.title });
  };
  return (
    <section className="your-coffee">
      <div className="container">

        <nav className="coffee-steps">
          <ol>
            {stepsList.map((step, idx) => (
              <li key={idx} className={selections[idx] ? "active" : ""}>
                <span>{`0${idx + 1}`}</span> {step}
              </li>
            ))}
          </ol>
        </nav>


        <div className="coffee-options">
          {coffeeQuestions.map((q, questionIndex) => (
            <div key={questionIndex} className="coffee-question">
              <h2 className="coffee-title">{q.question}</h2>
              <div className="coffee-cards">
                {q.options.map((option, idx) => {
                  const isActive = selections[questionIndex] === option.title;
                  return (
                    <article
                      key={idx}
                      className={`coffee-card ${isActive ? "active" : ""}`}
                      onClick={() => handleCardClick(questionIndex, option)}
                    >
                      <h3 className="coffee-card__title">{option.title}</h3>
                      <p className="coffee-card__desc">{option.desc}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="create-btn">
            <button onClick={() => setShowModal(true)}>Create my plan!</button>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
            <h3>Order Summary</h3>
            <p>
              “I drink my coffee as <span>{selections[0] || "___"}</span>,
              with a <span>{selections[1] || "___"}</span> type of bean.
              <span> {selections[2] || "___"}</span> ground all 
              <span> {selections[3] || "___"}</span>, sent to me 
              <span> {selections[4] || "___"}</span>.”
            </p>
            <button className="checkout-btn">Checkout</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Yourcoffe;
