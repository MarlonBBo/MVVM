import { useState } from "react";
import { CharacterService } from "../services/characterService";
import { Character, Characters } from "../models/Character";

export function useCharacterViewModel() {
  const [characters, setCharacters] = useState<Characters | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadCharacters(){
    try{
      setLoading(true)
      const data = await CharacterService.getCharacters();
      console.log('Dados recebidos:', data);
      console.log('Tipo dos dados:', Array.isArray(data) ? 'Array' : typeof data);
      if (Array.isArray(data)) {
        console.log('Quantidade de personagens:', data.length);
      }
      setCharacters(data)

    }catch(er){
      console.log('ERRO AO CARREGAR OS PERSONAGENS', er)
    }finally{
      setLoading(false)
    }
  }

  return {
    characters,
    loading,
    loadCharacters,
  };
}
