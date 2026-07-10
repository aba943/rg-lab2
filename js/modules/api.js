/**
 * API Manager - Gestiona las llamadas a la PokeAPI
 */

const BASE_URL = 'https://pokeapi.co/api/v2';

export class PokemonAPI {
    /**
     * Obtiene una lista de Pokémon
     * @param {number} limit - Cantidad de Pokémon a obtener
     * @param {number} offset - Desplazamiento
     */
    static async getPokemonList(limit = 20, offset = 0) {
        try {
            const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
            if (!response.ok) throw new Error('Error al obtener lista de Pokémon');
            return await response.json();
        } catch (error) {
            console.error('Error en getPokemonList:', error);
            throw error;
        }
    }
    
    /**
     * Obtiene detalles de un Pokémon específico
     * @param {string|number} id - ID o nombre del Pokémon
     */
    static async getPokemonDetail(id) {
        try {
            const response = await fetch(`${BASE_URL}/pokemon/${id}`);
            if (!response.ok) throw new Error(`Pokémon no encontrado: ${id}`);
            return await response.json();
        } catch (error) {
            console.error('Error en getPokemonDetail:', error);
            throw error;
        }
    }
    
    /**
     * Obtiene detalles de una especie de Pokémon
     * @param {string|number} id - ID o nombre de la especie
     */
    static async getPokemonSpecies(id) {
        try {
            const response = await fetch(`${BASE_URL}/pokemon-species/${id}`);
            if (!response.ok) throw new Error(`Especie no encontrada: ${id}`);
            return await response.json();
        } catch (error) {
            console.error('Error en getPokemonSpecies:', error);
            throw error;
        }
    }
    
    /**
     * Obtiene información de un tipo de Pokémon
     * @param {string} typeName - Nombre del tipo
     */
    static async getType(typeName) {
        try {
            const response = await fetch(`${BASE_URL}/type/${typeName}`);
            if (!response.ok) throw new Error(`Tipo no encontrado: ${typeName}`);
            return await response.json();
        } catch (error) {
            console.error('Error en getType:', error);
            throw error;
        }
    }
    
    /**
     * Obtiene una lista de Pokémon por tipo
     * @param {string} typeName - Nombre del tipo
     */
    static async getPokemonByType(typeName) {
        try {
            const typeData = await this.getType(typeName);
            return typeData.pokemon;
        } catch (error) {
            console.error('Error en getPokemonByType:', error);
            throw error;
        }
    }
    
    /**
     * Obtiene todos los tipos de Pokémon disponibles
     */
    static async getAllTypes() {
        try {
            const response = await fetch(`${BASE_URL}/type`);
            if (!response.ok) throw new Error('Error al obtener tipos');
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error en getAllTypes:', error);
            throw error;
        }
    }
    
    /**
     * Obtiene la cadena evolutiva de un Pokémon
     * @param {number} id - ID de la cadena evolutiva
     */
    static async getEvolutionChain(id) {
        try {
            const response = await fetch(`${BASE_URL}/evolution-chain/${id}`);
            if (!response.ok) throw new Error('Error al obtener cadena evolutiva');
            return await response.json();
        } catch (error) {
            console.error('Error en getEvolutionChain:', error);
            throw error;
        }
    }
    
    /**
     * Busca Pokémon por nombre (búsqueda local optimizada)
     * @param {string} query - Término de búsqueda
     * @param {Array} pokemonList - Lista de Pokémon a filtrar
     */
    static searchPokemon(query, pokemonList) {
        const lowerQuery = query.toLowerCase();
        return pokemonList.filter(pokemon => 
            pokemon.name.toLowerCase().includes(lowerQuery) ||
            pokemon.id.toString().includes(lowerQuery)
        );
    }
}
