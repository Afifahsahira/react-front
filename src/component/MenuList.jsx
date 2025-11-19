import React from "react";
import MenuItem from "./MenuItem";

export default function MenuList({ sushiMenu, addToCart, formatPrice }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {sushiMenu.map((item) => (
        <MenuItem
          key={item.id}
          item={item}
          addToCart={addToCart}
          formatPrice={formatPrice}
        />
      ))}
    </div>
  );
}
