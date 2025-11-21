import { api } from "./api"

export const CharacterService = {
    async getCharacters() {
        const response = await api(`/character`, 'GET')
        return response.data.results || response.data
    }
}