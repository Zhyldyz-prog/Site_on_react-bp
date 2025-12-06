import { Routes, Route } from "react-router-dom";
import CharactersList from "./pages/CharactersList";
import CharacterDetail from "./pages/CharacterDetail";
import Layout from "./layout/Layout";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout/>} >

      <Route path="/" element={<CharactersList />} />
      <Route path="/character/:id" element={<CharacterDetail />} />

      </Route>

    </Routes>
  );
}
