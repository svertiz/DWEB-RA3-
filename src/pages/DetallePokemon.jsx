export function DetallePokemon({ pokemon }) {
  return (
    <section className="detalle-pokemon">
      <a className="enlace-volver" href="/">
        Volver a la Pokédex
      </a>

      <div className="detalle-contenido">
        <div className="detalle-imagen">
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
            alt={pokemon.nombre}
          />
        </div>

        <div className="detalle-informacion">
          <span className="numero-pokemon">
            #{String(pokemon.id).padStart(3, '0')}
          </span>

          <h1>{pokemon.nombre}</h1>

          <p className="tipos-pokemon">
            {pokemon.tipos.join(', ')}
          </p>

          <div className="detalle-datos">
            <div>
              <span>Altura</span>
              <strong>{String(pokemon.altura).replace('.', ',')} m</strong>
            </div>

            <div>
              <span>Peso</span>
              <strong>{String(pokemon.peso).replace('.', ',')} kg</strong>
            </div>

            <div>
              <span>Experiencia base</span>
              <strong>{pokemon.experienciaBase}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}