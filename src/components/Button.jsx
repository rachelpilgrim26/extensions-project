import React from "react";

export default function Button({ kind = "ghost", onPress, children }) {
  const handleButtonClick = () => {
    onPress();
  };

  return (
    <button className={`btn btn-${kind}`} onClick={handleButtonClick}>
      {children}
    </button>
  );
}
