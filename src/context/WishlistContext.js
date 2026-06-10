import React, { createContext, useContext, useState } from "react";

// This context lets the Menu page and the Wishlist page share the same data.
const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  // Add an item to the wishlist (ignore if it is already there).
  function addToWishlist(item) {
    setWishlist(function (current) {
      const alreadyAdded = current.some(function (x) {
        return x.id === item.id;
      });
      if (alreadyAdded) {
        return current;
      }
      return [...current, item];
    });
  }

  // Remove an item from the wishlist by its id.
  function removeFromWishlist(id) {
    setWishlist(function (current) {
      return current.filter(function (x) {
        return x.id !== id;
      });
    });
  }

  // Check whether an item is already in the wishlist.
  function isInWishlist(id) {
    return wishlist.some(function (x) {
      return x.id === id;
    });
  }

  const value = {
    wishlist: wishlist,
    addToWishlist: addToWishlist,
    removeFromWishlist: removeFromWishlist,
    isInWishlist: isInWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

// Small helper hook so pages can read the wishlist easily.
export function useWishlist() {
  return useContext(WishlistContext);
}
