const BASE_URL = 'https://pokeapi.co/api/v2';

export const obtenerPokemones = async (offset = 0, limit = 20) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);
    if (!response.ok) throw new Error('Error al obtener Pokémon');
    return await response.json();
  } catch (error) {
    console.error('Error en obtener Pokemones:', error);
    throw error;
  }
};

export const obtenerDetallePokemon = async (nombre) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${nombre}`);
    if (!response.ok) throw new Error('Pokémon no encontrado');
    return await response.json();
  } catch (error) {
    console.error('Error en obtenerDetallePokemon:', error);
    throw error;
  }
};