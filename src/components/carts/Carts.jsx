import React from "react";
import Cart from "./Cart";

const Carts = () => {
  return (
    <div className="container mx-auto">
      <div className="mt-10 flex justify-between gap-10">
        <Cart title="Pending" count="1" className="bg-gray-500"/>
        <Cart title="Submitted" count="1" className="bg-purple-500"/>
        <Cart title="Reviewed" count="1" className="bg-green-500"/>
      </div>
    </div>
  );
};

export default Carts;
