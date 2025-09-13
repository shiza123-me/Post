import React, { useState } from "react";

function ShowHideText() {
  // Step 1: State to track visibility
  const [isVisible, setIsVisible] = useState(false);

  // Step 2: Toggle function
  const toggleText = () => {
    setIsVisible(!isVisible); // flip between true and false
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* Step 3: Button to toggle */}
      <button onClick={toggleText}>
        {isVisible ? "Hide" : "Show"}
      </button>

      {/* Step 4: Conditional rendering */}
      {isVisible && <h1>Hello World</h1>}
    </div>
  );
}

export default ShowHideText;
