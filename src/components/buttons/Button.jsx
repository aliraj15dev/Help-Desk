import React from "react";

const Button = ({ btn, activeBtn, handleBtn, index, length }) => {
  const isActive = activeBtn === btn;

  const roundedClass =
    index === 0
      ? "rounded-l-xl"
      : index === length - 1
      ? "rounded-r-xl"
      : "";

  return (
    <button onClick={() => handleBtn(btn)} className={`p-4 text-2xl font-bold cursor-pointer ${roundedClass}
      ${isActive ? "bg-purple-500 text-white" : "bg-purple-200 text-purple-600"}`}>{btn}</button>
  );
};

export default Button;
