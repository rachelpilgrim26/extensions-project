import { useState } from "react";
import { extensionsSeed } from "../data.js";
import Card from "../components/Card.jsx";

export default function Home() {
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

  const shown = list.filter((item) => {
    if (filter === "active") return item.isActive === true;
    if (filter === "inactive") return item.isActive === false;
    return true;
  });

  return (
    <div className="page">
      <div className="header-bar">
        <h1 className="title">Extensions List</h1>

        <div className="filters">
          <button
            className={`chip ${filter === "active" ? "chip-on" : ""}`}
            onClick={() => setFilter("active")}
          >
            Active
          </button>

          <button
            className={`chip ${filter === "inactive" ? "chip-on" : ""}`}
            onClick={() => setFilter("inactive")}
          >
            Inactive
          </button>

          <button
            className={`chip ${filter === "all" ? "chip-on" : ""}`}
            onClick={() => setFilter("all")}
          >
            Show All
          </button>
        </div>
      </div>

      <div className="grid">
        {shown.map((item) => (
          <Card key={item.id} item={item} onRemove={remove} onToggle={toggle} />
        ))}

        {shown.length === 0 && <p className="empty">No results.</p>}
      </div>
    </div>
  );
}
