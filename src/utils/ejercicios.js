function compararPorNombre(pokemon1, pokemon2) {
  return pokemon1.nombre.localeCompare(pokemon2.nombre);
}

function compararPorAltura(pokemon1, pokemon2) {
  return pokemon1.altura - pokemon2.altura;
}

function compararPorPeso(pokemon1, pokemon2) {
  return pokemon1.peso - pokemon2.peso;
}

// Devuelve una colección nueva sin modificar la original.
export function filtrarYOrdenar(pokemons, nombre, tipo, alturaMin, pesoMax, orden, direccion) {
  const resultado = [];
  const nombreBuscado = nombre.trim().toLowerCase();

  for (const pokemon of pokemons) {
    if (nombreBuscado !== '' && !pokemon.nombre.toLowerCase().includes(nombreBuscado)) {
      continue;
    }
    if (tipo !== '' && !pokemon.tipos.includes(tipo)) {
      continue;
    }
    if (alturaMin !== '' && pokemon.altura < Number(alturaMin)) {
      continue;
    }
    if (pesoMax !== '' && pokemon.peso > Number(pesoMax)) {
      continue;
    }
    resultado.push(pokemon);
  }

  switch (orden) {
    case 'altura':
      resultado.sort(compararPorAltura);
      break;
    case 'peso':
      resultado.sort(compararPorPeso);
      break;
    default:
      resultado.sort(compararPorNombre);
  }
  if (direccion === 'desc') {
    resultado.reverse();
  }
  return resultado;
}

export function compararAltura(primero, segundo) {
  const mensaje = primero.nombre + ' mide ' + primero.altura + ' m y ' + segundo.nombre + ' mide ' + segundo.altura + ' m. ';
  if (primero.altura > segundo.altura) {
    return mensaje + primero.nombre + ' es el más alto.';
  }
  if (segundo.altura > primero.altura) {
    return mensaje + segundo.nombre + ' es el más alto.';
  }
  return mensaje + 'Hay empate.';
}

export function compararPeso(primero, segundo) {
  const mensaje = primero.nombre + ' pesa ' + primero.peso + ' kg y ' + segundo.nombre + ' pesa ' + segundo.peso + ' kg. ';
  if (primero.peso > segundo.peso) {
    return mensaje + primero.nombre + ' pesa más.';
  }
  if (segundo.peso > primero.peso) {
    return mensaje + segundo.nombre + ' pesa más.';
  }
  return mensaje + 'Hay empate.';
}
