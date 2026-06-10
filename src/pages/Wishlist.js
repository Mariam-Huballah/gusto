import React from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();


  const total = wishlist.reduce(function (sum, item) {
    return sum + item.price;
  }, 0);

  return (
    <div>
      <section className="wishlist page-top">
        <div className="heading">
          <span>Saved For Later</span>
          <h2>My Wishlist</h2>
        </div>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <i className="bx bx-heart"></i>
            <p>Your wishlist is empty.</p>
            <Link to="/menu" className="btn">
              Browse Menu
            </Link>
          </div>
        ) : (
          <div>
            <div className="menu-container">
              {wishlist.map(function (item) {
                return (
                  <div className="box" key={item.id}>
                    <div className="box-img">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <h2>{item.name}</h2>
                    <h3>{item.type}</h3>
                    <span>{item.price.toFixed(2)}$</span>
                    <i
                      className="bx bx-trash add-to-cart"
                      title="Remove from wishlist"
                      onClick={function () {
                        removeFromWishlist(item.id);
                      }}
                    ></i>
                  </div>
                );
              })}
            </div>

            <div className="wishlist-total">
              <h3>
                {wishlist.length} item(s) — Total: {total.toFixed(2)}$
              </h3>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default Wishlist;
