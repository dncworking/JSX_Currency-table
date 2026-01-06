import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import data from "./data.json";
import TransactionTable from "./TransactionTable.jsx";

function App() {
  return (
    <div>
      <TransactionTable data={data} />
    </div>
  );
}

export default App;
