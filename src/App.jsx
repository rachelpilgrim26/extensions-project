import React, { useState } from "react";
import Home from "./pages/Home.jsx";
import { extensionsSeed } from "./data.js";

export default function App() {
  const [list, setList] = useState(extensionsSeed);
  const [filter, setFilter] = useState("all");

  const toggle = (id, isActive) => {
    setList((prevList) =>
      prevList.map((item) => (item.id === id ? { ...item, isActive } : item))
    );
  };

  const remove = (id) => {
    setList((prevList) => prevList.filter((item) => item.id !== id));
  };

  return (
    <Home
      items={list}
      currentFilter={filter}
      setCurrentFilter={setFilter}
      onToggleById={toggle}
      onRemoveById={remove}
    />
  );
}
