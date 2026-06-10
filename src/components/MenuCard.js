import React from "react";
import { useWishlist } from "../context/WishlistContext";
function MenuCard({ item }) {
  const { addToWishlist, isInWishlist } = useWishlist();
  const added = isInWishlist(item.id);

  return (
    <div className="box">
      <div className="box-img">
        <img src={item.image} alt={item.name} />
      </div>

      <h2>{item.name}</h2>
      <h3>{item.type}</h3>
      <span>{item.price.toFixed(2)}$</span>

      <i
        className={
          added
            ? "bx bxs-heart add-to-cart added"
            : "bx bx-heart add-to-cart"
        }
        title={added ? "Added to wishlist" : "Add to wishlist"}
        onClick={function () {
          addToWishlist(item);
        }}
      ></i>
    </div>
  );
}

export default MenuCard;
