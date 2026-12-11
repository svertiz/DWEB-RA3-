const URL_API = 'https://pokeapi.co/api/v2';
export const LIMITE = 24;

async function obtenerJSON(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error('Error HTTP ' + respuesta.status);
  return respuesta.json();
}


export async function cargarPokemon() {
  const listado = await obtenerJSON(URL_API + '/pokemon?limit=' + LIMITE);
  const peticiones = [];
  for (const resultado of listado.results) {
    peticiones.push(obtenerJSON(resultado.url));
  }

  const fichas = await Promise.all(peticiones);
  const pokemons = [];

  for (const ficha of fichas) {
    const tipos = [];
    for (const entrada of ficha.types) {
      tipos.push(entrada.type.name);
    }

    pokemons.push({
      id: ficha.id,
      nombre: ficha.name,
      tipos,
      altura: ficha.height / 10,
      peso: ficha.weight / 10,
      experienciaBase: ficha.base_experience,
    });
  }

  function compararPorNombre(pokemon1, pokemon2) {
    return pokemon1.nombre.localeCompare(pokemon2.nombre);
  }

  pokemons.sort(compararPorNombre);
  return pokemons;
}
