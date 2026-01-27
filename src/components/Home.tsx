import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCharacters } from "../context/CharactersContext";
import Select from "react-select";
import type { Character } from "../types";

const Home = () => {
  const characters = useCharacters();
  const [randomChar, setRandomChar] = useState<Character | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (characters.length > 0) {
      const random = characters[Math.floor(Math.random() * characters.length)];
      const timeoutId = setTimeout(() => setRandomChar(random), 0);
      return () => clearTimeout(timeoutId);
    }
  }, [characters]);

  const [inputValue, setInputValue] = useState("");

  const options = characters.map((c) => ({ value: c.id, label: c.name }));

  const handleSelect = (selected: { value: number; label: string } | null) => {
    if (selected) {
      navigate(`/character/${selected.value}`);
    }
  };

  const handleInputChange = (newValue: string) => {
    setInputValue(newValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && inputValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(inputValue)}`);
    }
  };

  return (
    <div className="text-center">
      <div className="mb-8">
        <h1
          className="text-5xl font-black text-yellow-400 mb-2"
          style={{
            fontFamily: "Arial Black, Arial, sans-serif",
            textShadow:
              "2px 2px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000",
          }}
        >
          SimpFinder
        </h1>
        <p className="text-xl text-gray-600 font-medium italic">
          The Ultimate Simpsons Character Browser
        </p>
        <div className="mt-6">
          <div className="inline-block p-4 bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-2xl shadow-lg border-4 border-yellow-600">
            <svg
              width="80"
              height="60"
              viewBox="0 0 80 60"
              className="text-black"
            >
              {/* Nuclear Power Plant Base */}
              <rect
                x="25"
                y="45"
                width="30"
                height="12"
                fill="#FFD90F"
                stroke="#000"
                strokeWidth="1"
              />
              <rect
                x="28"
                y="42"
                width="24"
                height="3"
                fill="#FFD90F"
                stroke="#000"
                strokeWidth="1"
              />

              {/* Main Reactor Dome */}
              <ellipse
                cx="40"
                cy="35"
                rx="12"
                ry="8"
                fill="#FFD90F"
                stroke="#000"
                strokeWidth="1"
              />
              <ellipse cx="40" cy="35" rx="6" ry="4" fill="#000" />
              <rect x="37" y="31" width="6" height="8" fill="#FFD90F" />
              <rect x="38" y="32" width="4" height="6" fill="#000" />
              <rect x="39" y="33" width="2" height="4" fill="#FFD90F" />

              {/* Cooling Towers */}
              <ellipse
                cx="28"
                cy="25"
                rx="3"
                ry="6"
                fill="#FFD90F"
                stroke="#000"
                strokeWidth="1"
              />
              <ellipse
                cx="52"
                cy="25"
                rx="3"
                ry="6"
                fill="#FFD90F"
                stroke="#000"
                strokeWidth="1"
              />

              {/* Radiation Symbol */}
              <circle cx="40" cy="18" r="2" fill="#000" />
              <path d="M40 16 L42 18 L40 20 L38 18 Z" fill="#000" />

              {/* Steam/Clouds */}
              <path
                d="M20 15 Q25 10 30 15 Q25 8 20 15"
                fill="#87CEEB"
                opacity="0.7"
              />
              <path
                d="M50 15 Q55 10 60 15 Q55 8 50 15"
                fill="#87CEEB"
                opacity="0.7"
              />

              {/* Homer's Donut (small easter egg) */}
              <circle
                cx="15"
                cy="50"
                r="3"
                fill="#8B4513"
                stroke="#000"
                strokeWidth="0.5"
              />
              <circle cx="15" cy="50" r="1.5" fill="#D2691E" />
            </svg>
          </div>
        </div>
      </div>

      {randomChar && (
        <div className="mb-8">
          <img
            src={`https://cdn.thesimpsonsapi.com/500${randomChar.portrait_path}`}
            alt={randomChar.name}
            className="mx-auto w-48 h-48 object-cover rounded-lg shadow-lg"
          />
          <p className="mt-4 text-xl font-semibold text-gray-700">
            {randomChar.name}
          </p>
        </div>
      )}

      <div className="max-w-lg mx-auto">
        <div className="mb-4">
          <Select
            options={options}
            onChange={handleSelect}
            onInputChange={handleInputChange}
            inputValue={inputValue}
            onKeyDown={handleKeyDown}
            placeholder="Search for a character..."
            isClearable
            isSearchable
            className="react-select-container"
            classNamePrefix="react-select"
            menuIsOpen={inputValue.length > 0}
          />
          {inputValue.trim() && (
            <button
              onClick={() =>
                navigate(`/search?q=${encodeURIComponent(inputValue)}`)
              }
              className="mt-2 w-full px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            >
              Search for "{inputValue}"
            </button>
          )}
        </div>
        <div className="text-center">
          <button
            onClick={() => navigate("/search?q=")}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
          >
            Browse All Characters
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
