import React from "react";
import { Link } from "react-router-dom";
import MenuCard from "../components/MenuCard";
import menuItems from "../data/menuItems";

function Home() {
  const previewItems = menuItems.slice(0, 3);

  return (
    <div>
      <section className="home" id="home">
        <div className="home-text">
          <h1>Gusto Italiano</h1>
          <h2>
            The tasty italian dishes of <br /> your choice
          </h2>
          <Link to="/menu" className="btn">
            View Menu
          </Link>
        </div>
        <div className="home-img">
          <img src="/images/italian-flag-and-cuisine.webp" alt="Italian cuisine" />
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-img">
          <img src="/images/chef-serving-spaghetti.webp" alt="Chef serving spaghetti" />
        </div>
        <div className="about-text">
          <span>About Us</span>
          <h2>
            We make good and <br /> tasty food
          </h2>
          <p>
            We make the best! Italian food is renowned for its simplicity and
            emphasis on fresh, high-quality ingredients, with a focus on flavors
            that allow the natural tastes of the ingredients to shine.
          </p>
          <Link to="/menu" className="btn">
            Learn More
          </Link>
        </div>
      </section>

      <section className="menu" id="menu">
        <div className="heading">
          <span>Menu</span>
          <h2>Italian menu of the week</h2>
        </div>
        <div className="menu-container">
          {previewItems.map(function (item) {
            return <MenuCard key={item.id} item={item} />;
          })}
        </div>
        <div className="heading" style={{ marginTop: "2rem" }}>
          <Link to="/menu" className="btn">
            See Full Menu
          </Link>
        </div>
      </section>

      <section className="services" id="services">
        <div className="heading">
          <span>Services</span>
          <h2>We provide best italiano services</h2>
        </div>

        <div className="servives-container">
          <div className="s-box">
            <img src="/images/food-delivery-online.webp" alt="Order online" />
            <h3>You Order</h3>
            <p>
              Scroll, drool, click — that's all it takes to get your fave food on
              the way!
            </p>
          </div>
          <div className="s-box">
            <img
              src="/images/asian-business-waiter-holding-box-container.webp"
              alt="Shipping"
            />
            <h3>Shipping</h3>
            <p>
              We're on it! Your food is getting packed up and sent out faster
              than you can say "I'm hungry."
            </p>
          </div>
          <div className="s-box">
            <img
              src="/images/food-delivery-service-fast-food-delivery-scooter-delivery-service-illustration_67394-869.webp"
              alt="Delivered"
            />
            <h3>Delivered</h3>
            <p>
              Your doorbell rings, your food's here, and your belly's about to be
              very happy!
            </p>
          </div>
        </div>
      </section>

      <section className="connect">
        <div className="connect-text">
          <span>Let's Talk</span>
          <h2>Connect now</h2>
        </div>
        <Link to="/contact" className="btn">
          Contact Us
        </Link>
      </section>
    </div>
  );
}

export default Home;
