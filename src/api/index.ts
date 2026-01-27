import type { Character } from '../types';

const BASE_URL = 'https://thesimpsonsapi.com/api';

export async function fetchAllCharacters(): Promise<Character[]> {
  const all: Character[] = [];
  let page = 1;
  while (true) {
    try {
      const res = await fetch(`${BASE_URL}/characters?page=${page}`);
      const data = await res.json();
      console.log('API Response for page', page, ':', data); // Debug

      let characters: Character[];
      if (data.results && Array.isArray(data.results)) {
        characters = data.results;
      } else if (Array.isArray(data)) {
        characters = data;
      } else if (data.data && Array.isArray(data.data)) {
        characters = data.data;
      } else if (data.characters && Array.isArray(data.characters)) {
        characters = data.characters;
      } else {
        console.error('Unexpected API response format:', data);
        break;
      }

      if (characters.length === 0) break;
      all.push(...characters);
      page++;
      if (page > 10) break; // Safety limit, reduce from 60
    } catch (error) {
      console.error('Error fetching page', page, ':', error);
      break;
    }
  }
  console.log('Total characters loaded:', all.length);
  return all;
}

export async function fetchCharacterById(id: number): Promise<Character> {
  const res = await fetch(`${BASE_URL}/characters/${id}`);
  return res.json();
}