import { useParams, Link } from "react-router-dom";
import { characters } from "../data";

export default function CharacterDetail() {
  const { id } = useParams();
  const character = characters.find((c) => c.id === Number(id));

  if (!character) return <h2>Персонаж не найден</h2>;

  return (

    <div className="container character-detail">
      <Link to="/" className="back-link">⬅ Назад</Link>
      <h1>{character.name}</h1>
      <img src={character.image} alt={character.name} />
      <h3>{character.role}</h3>
      <p>{character.description}</p>
    </div>
  
  );
}
