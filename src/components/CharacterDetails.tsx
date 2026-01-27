import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchCharacterById } from "../api";
import type { Character } from "../types";

const CharacterDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [character, setCharacter] = useState<Character | null>(null);

  useEffect(() => {
    if (id) {
      fetchCharacterById(Number(id)).then(setCharacter).catch(console.error);
    }
  }, [id]);

  if (!character)
    return <div className="text-center">Loading...</div>;

  return (
    <div className="text-center">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-6">
          <img
            src={`https://cdn.thesimpsonsapi.com/500${character.portrait_path}`}
            alt={character.name}
            className="w-64 h-64 object-cover mx-auto rounded-lg shadow-lg"
          />
          <h1 className="text-3xl font-bold text-gray-800 mt-4">{character.name}</h1>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Details</h2>
            <div className="space-y-2">
              <p className="text-gray-600">
                <span className="font-medium">Age:</span> {character.age}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Gender:</span> {character.gender}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Occupation:</span> {character.occupation}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Status:</span> {character.status}
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Famous Phrases</h2>
            <p className="text-gray-600 italic">"{character.phrases.join('", "')}"</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetails;
