import React from "react";
import Chat from "./Chat";
import { APP_TITLE, APP_SUBTITLE } from "./constants";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>{APP_TITLE}</h1>
        <p>{APP_SUBTITLE}</p>
      </header>
      <main className="App-main">
        <Chat />
      </main>
    </div>
  );
}

export default App;
