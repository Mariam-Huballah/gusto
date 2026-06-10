import React from "react";
import MenuCard from "../components/MenuCard";
import menuItems from "../data/menuItems";

function Menu() {
  return (
    <div>
      <section className="menu page-top" id="menu">
        <div className="heading">
          <span>Our Menu</span>
          <h2>Full Italian Menu</h2>
          <p className="page-subtitle">
            Tap the heart on any dish to add it to your wishlist.
          </p>
        </div>

        <div className="menu-container">
          {menuItems.map(function (item) {
            return <MenuCard key={item.id} item={item} />;
          })}
        </div>
      </section>
    </div>
  );
}

export default Menu;
