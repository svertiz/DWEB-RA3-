import { ListadoPokemon } from './pages/ListadoPokemon.jsx';
import { DetallePokemon } from './pages/DetallePokemon.jsx';

export function App({ pokemons }) {
    const ruta = window.location.pathname;
    const parametros = new URLSearchParams(window.location.search);
    const id = Number(parametros.get('id'));

    let contenido;

      switch (ruta) {
        case '/':
          contenido = <ListadoPokemon pokemons={pokemons} />;
          break;

        case '/detalle':
          const pokemon = pokemons.find(p => p.id === id);

          contenido = pokemon
            ? <DetallePokemon pokemon={pokemon} />
            : <p>Pokémon no encontrado.</p>;
          break;

        default:
          contenido = <p>Página no encontrada.</p>;
      }

  return (
    <>
      <header className="barra">Pokémon React</header>
      <main>
        {contenido}
      </main>
      <footer>DAM2 · Desarrollo Web en Entorno Cliente</footer>
    </>
  );
}