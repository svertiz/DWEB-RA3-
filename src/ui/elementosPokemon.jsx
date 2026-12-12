function crearFila(fila) {
  return (
    <tr key={fila.id} id={'fila-' + fila.id}>
      <td>
        <input
          type="checkbox"
          aria-label={'Seleccionar a ' + fila.nombre}
          id={'seleccion-' + fila.id}
        />
      </td>
      <th scope="row">{fila.nombre}</th>
      <td>{fila.tipos.join(', ')}</td>
      <td>{String(fila.altura).replace('.', ',')} m</td>
      <td>{String(fila.peso).replace('.', ',')} kg</td>
        <td>
          <a href={`/detalle?id=${fila.id}`}>
            Ver detalle
          </a>
        </td>
    </tr>
  );
}

function crearTarjeta(pokemon){
    return (
        <article className="tarjeta-pokemon" key={pokemon.id}>
          <div className="tarjeta-cabecera">
            <span className="numero-pokemon">#{String(pokemon.id).padStart(3, '0')}</span>
            <input type="checkbox" aria-label={'Seleccionar a ' + pokemon.nombre} id={'seleccion-' + pokemon.id} />
          </div>
          <img
            className="imagen-pokemon"
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
            alt={pokemon.nombre}
          />
          <h2>{pokemon.nombre}</h2>
          <p className="tipos-pokemon">{pokemon.tipos.join(', ')}</p>
          <div className="datos-pokemon">
            <div>
              <span>Altura</span>
              <strong>{String(pokemon.altura).replace('.', ',')} m</strong>
            </div>
            <div>
              <span>Peso</span>
              <strong>{String(pokemon.peso).replace('.', ',')} kg</strong>
            </div>
          </div>
          <a className="boton-detalle" href={`/detalle?id=${pokemon.id}`}>
            Ver detalle
          </a>
        </article>
        )
}

// La plantilla de cada elemento se define en el metodo crearFila.
export function crearFilas(pokemons) {
  const filas = [];
  for (const ficha of pokemons) {
    filas.push(crearFila(ficha));
  }
  return filas;
}

function obtenerTipos(pokemons) {
  const tipos = new Set();
  for (const ficha of pokemons) {
    for (const tipo of ficha.tipos) {
      tipos.add(tipo);
    }
  }
  return Array.from(tipos).sort();
}

export function crearOpcionesTipo(pokemons) {
  const opciones = [];
  for (const tipo of obtenerTipos(pokemons)) {
    opciones.push(<option key={tipo} value={tipo}>{tipo}</option>);
  }
  return opciones;
}


export function crearTarjetas(pokemons){
    const tarjeta = [];
    for (const pokemon of pokemons) {
       tarjeta.push(crearTarjeta(pokemon));
    }
    return tarjeta;
}