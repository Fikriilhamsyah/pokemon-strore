import axios from "axios";

const BASE_URL = "https://pokeapi.co/api/v2";

export const getPokemons = async (): Promise<any[]> => {
  try {
    // Mengambil 20 data
    const response = await axios.get(
      `${BASE_URL}/pokemon?limit=20`
    );

    // Result
    const results = response.data.results;

    const detailedData = await Promise.all(
      results.map(async (pokemon: any) => {
        const detail = await axios.get(
          pokemon.url
        );

        return {
          id: detail.data.id,
          name: detail.data.name,
          image:
            detail.data.sprites.other[
              "official-artwork"
            ].front_default,
          type:
            detail.data.types[0].type.name,
          price:
            Math.floor(
              Math.random() * 100000
            ) + 50000,
          description: `${detail.data.name} pokemon`,
        };
      })
    );

    return detailedData;
  } catch (error) {
    console.log(error);
    return [];
  }
};