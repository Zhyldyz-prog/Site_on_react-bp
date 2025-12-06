import { Link } from "react-router-dom";
import { characters } from "../data";

export default function CharactersList() {
  return (
    <div>
      <h2 style={{ textAlign: "center", color: "#c8a951" }}>
        Characters of Wakanda
      </h2>

      <div className="cards-grid">
        {characters.map((ch) => (
          <div className="card" key={ch.id}>
            <img src={ch.image} alt={ch.name} />
            <h2>{ch.name}</h2>
            <p>{ch.role}</p>
            <Link to={`/character/${ch.id}`}>Подробнее</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
