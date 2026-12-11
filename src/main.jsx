import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { App } from './App.jsx';
import * as utilidadesPokemon from './utils/pokemon.js';
import './index.css';

const pokemons = await utilidadesPokemon.cargarPokemon();

// Buscamos el contenedor declarado en index.html y creamos una raíz de React.
const root = ReactDOM.createRoot(document.getElementById('root'));

// render muestra App dentro del contenedor. Las etiquetas con mayúscula
// representan componentes de React; las minúsculas representan elementos HTML.
root.render(
  <React.StrictMode>
    <App pokemons={pokemons} />
  </React.StrictMode>,
);
