import React from "react";
import CounterApp from "./CounterApp";
import Greeting from "./Greeting";

function App() {
  return (
    <div>
      <CounterApp />
      <hr />
      <Greeting name="Alice" />
      <Greeting />
    </div>
  );
}

export default App;
