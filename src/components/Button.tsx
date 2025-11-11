import React from 'react';
import "../assets/styles/components/_button.scss";

interface Buttonval {
  titleval: React.ReactNode;
  type?: "primary" | "seconadry";
  onClick?: () => void;
}

function Button({ titleval, type = "primary",onClick }: Buttonval) {
  return (
    <div className="btn">
      <button className={type} onClick={onClick}>{titleval}</button>
    </div>
  );
}

export default Button;
