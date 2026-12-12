import * as elementos from '../ui/elementosPokemon.jsx';
import * as utilidadesPokemon from '../utils/pokemon.js';
import { filtrarYOrdenar } from '../utils/ejercicios.js';
import { useState } from 'react';

export function ListadoPokemon({ pokemons }) {

  const [vista, setVista] = useState('listado');
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState('');
  const [alturaMin, setAlturaMin] = useState('');
  const [pesoMax, setPesoMax] = useState('');
  const [orden, setOrden] = useState('nombre');
  const [direccion, setDireccion] = useState('asc');

  const pokemonsFiltrados = filtrarYOrdenar(
    pokemons,
    nombre,
    tipo,
    alturaMin,
    pesoMax,
    orden,
    direccion
  );

  const opcionesTipo = elementos.crearOpcionesTipo(pokemons);
  const filas = vista === 'listado'
    ? elementos.crearFilas(pokemonsFiltrados)
    : elementos.crearTarjetas(pokemonsFiltrados);

  const cambiarVista = () => {
    setVista(vista === 'listado' ? 'galeria' : 'listado');
  };

  return (
    <>
      <h1>Pokédex</h1>
      <p>Catálogo de los primeros {utilidadesPokemon.LIMITE} Pokémon de PokeAPI. Selecciona dos para compararlos.</p>

        <div className="filtros">
          <label>
            Nombre
            <input
              name="nombre"
              type="search"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </label>

          <label>
            Tipo
            <select
              name="tipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            >
              <option value="">Todos</option>
              {opcionesTipo}
            </select>
          </label>

          <label>
            Altura mínima (m)
            <input
              name="alturaMin"
              type="number"
              min="0"
              step="any"
              value={alturaMin}
              onChange={(e) => setAlturaMin(e.target.value === '' ? '' : Number(e.target.value))}
            />
          </label>

          <label>
            Peso máximo (kg)
            <input
              name="pesoMax"
              type="number"
              min="0"
              step="any"
              value={pesoMax}
              onChange={(e) => setPesoMax(e.target.value === '' ? '' : Number(e.target.value))}
            />
          </label>

          <label>
            Ordenar por
            <select
              name="orden"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              <option value="nombre">Nombre</option>
              <option value="altura">Altura</option>
              <option value="peso">Peso</option>
            </select>
          </label>

          <label>
            Dirección
            <select
              name="direccion"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
            >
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

        <p role="status">
          <span id="cantidad-pokemon">{pokemonsFiltrados.length}</span> de {pokemons.length} Pokémon
        </p>

        {pokemonsFiltrados.length === 0 && (
          <p id="sin-coincidencias">
            No hay Pokémon que coincidan con los filtros.
          </p>
        )}
      <button type="button" onClick={cambiarVista}>
        {vista === 'listado' ? 'Ver galería' : 'Ver listado'}
      </button>
        {vista === 'listado' ? (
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
        ) : (
          <div className="galeria-pokemon">
            {filas}
          </div>
        )}
    </>
  );
}
