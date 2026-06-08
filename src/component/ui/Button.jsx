import React from "react";

const Button = ({
  btnFunction,
  btnStyle = '',
  children,
  btnType = "button",
}) => {
  return (
    <button
    type={btnType}
      onClick={btnFunction}
      className={`cursor-pointer ${btnStyle}`}
    >
      {
      children
      }

    </button>
  );
};

export default Button;
