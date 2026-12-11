import * as elementos from '../ui/elementosPokemon.jsx';
import * as utilidadesPokemon from '../utils/pokemon.js';

export function ListadoPokemon({ pokemons }) {
  const opcionesTipo = elementos.crearOpcionesTipo(pokemons);
  const filas = elementos.crearFilas(pokemons);
  return (
    <>
      <h1>Pokédex</h1>
      <p>Catálogo de los primeros {utilidadesPokemon.LIMITE} Pokémon de PokeAPI. Selecciona dos para compararlos.</p>
      <div className="filtros">
        <label>Nombre<input name="nombre" type="search" /></label>
        <label>Tipo
          <select name="tipo">
            <option value="">Todos</option>
            {opcionesTipo}
          </select>
        </label>
        <label>Altura mínima (m)<input name="alturaMin" type="number" min="0" step="any" /></label>
        <label>Peso máximo (kg)<input name="pesoMax" type="number" min="0" step="any" /></label>
        <label>Ordenar por
          <select name="orden">
            <option value="nombre">Nombre</option>
            <option value="altura">Altura</option>
            <option value="peso">Peso</option>
          </select>
        </label>
        <label>Dirección
          <select name="direccion">
            <option value="asc">Ascendente</option>
            <option value="desc">Descendente</option>
          </select>
        </label>
      </div>

      <section className="comparacion" aria-labelledby="titulo-comparacion">
        <h2 id="titulo-comparacion">Comparar Pokémon</h2>
        <p id="seleccion-pokemon" aria-live="polite">Seleccionados (0/2) · Ninguno</p>
        <button type="button">Comparar altura</button>
        <button type="button">Comparar peso</button>
        <output id="resultado-comparacion" aria-live="polite" />
      </section>

      <p role="status"><span id="cantidad-pokemon">{pokemons.length}</span> de {pokemons.length} Pokémon</p>
      <p id="sin-coincidencias" hidden>No hay Pokémon que coincidan con los filtros.</p>
      <div className="tabla">
        <table>
          <thead>
            <tr>
              <th scope="col">Seleccionar</th>
              <th scope="col">Nombre</th>
              <th scope="col">Tipos</th>
              <th scope="col">Altura</th>
              <th scope="col">Peso</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody id="filas-pokemon">
            {filas}
          </tbody>
        </table>
      </div>
    </>
  );
}
