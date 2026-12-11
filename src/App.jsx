import { ListadoPokemon } from './pages/ListadoPokemon.jsx';

export function App({ pokemons }) {
  return (
    <>
      <header className="barra">Pokémon React</header>
      <main>
        <ListadoPokemon pokemons={pokemons} />
      </main>
      <footer>DAM2 · Desarrollo Web en Entorno Cliente</footer>
    </>
  );
}
