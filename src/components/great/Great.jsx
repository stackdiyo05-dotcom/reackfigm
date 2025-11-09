import "./Great.css";
import home1 from "../../assets/images/home_1.jpg";

const Great = () => {

  const handleClick = () => {
    alert("Your plan has been created successfully!");
  }

  return (
    <section className="great container" style={{ backgroundImage: `url(${home1})` }} role="region" aria-label="Hero">
        <div className="content">
          <h1>Great coffee made simple.</h1>
          <p>
            Start your mornings with the world’s best coffees. Try our expertly curated artisan coffees
            from our best roasters delivered directly to your door, at your schedule.
          </p>
          <button className="btn" onClick={handleClick}>Create your plan</button>
        </div>  
    </section>
  )
}

export default Great
