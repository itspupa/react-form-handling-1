import "./App.css";
import { useState } from "react";

function App() {
  const [greetingMessage, setGreetingMessage] = useState("Greeting Message");
  const [inputValue, setInputValue] = useState("");

  const handleUpdateClick = () => {
    setGreetingMessage(inputValue);
  };

  return (
    <div className="App">
      <div className="greeting-container">{greetingMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input
          id="greeting-message"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={handleUpdateClick}>Update text</button>
      </div>
    </div>
  );
}

export default App;
