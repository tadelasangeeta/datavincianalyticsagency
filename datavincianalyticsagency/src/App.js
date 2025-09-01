import React from "react";
import CardLayout from "./CardLayout";
import CheckboxTree from "./CheckboxTree";
import "./App.css";

function App() {
  return (
    <div className="app">
     <header className="header">
      <h1>Assignment Demo</h1>
     </header>
     <main className="content">
        <section>
          <h2>
            Task 1: Responsive Layout
          </h2>
          <CardLayout />
        </section>
        <section>
          <h2>Task 2: Nested Checkbox</h2>
          <CheckboxTree/>
        </section>
     </main>
    </div>
  );
}
export default App;