import React from "react";

const Cart = ({ title, count, className }) => {
  return (
    <>
      <div className={`flex-1 ${className} text-white px-5 py-20 text-center rounded-lg cursor-pointer`}>
        <h2 className="text-4xl">{title}</h2>
        <span className="text-2xl">{count}</span>
      </div>
    </>
  );
};

export default Cart;
