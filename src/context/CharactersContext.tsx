import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { fetchAllCharacters } from "../api";
import type { Character } from "../types";

const CharactersContext = createContext<Character[]>([]);

export const useCharacters = () => useContext(CharactersContext);

interface CharactersProviderProps {
  children: ReactNode;
}

export const CharactersProvider: React.FC<CharactersProviderProps> = ({
  children,
}) => {
  const [characters, setCharacters] = useState<Character[]>([]);

  useEffect(() => {
    fetchAllCharacters().then(setCharacters).catch(console.error);
  }, []);

  return (
    <CharactersContext.Provider value={characters}>
      {children}
    </CharactersContext.Provider>
  );
};
