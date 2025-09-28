import React from "react";

const Greeting = ({ name }) => {
  return (
    <h2>
      Hello, {name ? name : "Guest"}!
    </h2>
  );
};

export default Greeting;
