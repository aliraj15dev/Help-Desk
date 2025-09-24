import React, { useState } from "react";
import Button from "./Button";

const Buttons = () => {
  const [activeBtn, setActiveBtn] = useState("All");

  const allBtn = ["All", "Pending", "Submitted", "Reviewed"];

  const handleBtn = (title) => {
    setActiveBtn(title);
  };

  return (
    <div className="container mx-auto mt-10">
      <div className="flex justify-end">
        {allBtn.map((btn,index) => (
          <Button
            key={index}
            btn={btn}
            activeBtn={activeBtn}
            handleBtn={handleBtn}
            index={index}
            length={allBtn.length}
          />
        ))}
      </div>
    </div>
  );
};

export default Buttons;
