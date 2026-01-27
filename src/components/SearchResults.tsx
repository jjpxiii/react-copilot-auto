import { useSearchParams, Link } from "react-router-dom";
import { useCharacters } from "../context/CharactersContext";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const characters = useCharacters();
  const filtered = query.trim()
    ? characters.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase()),
      )
    : characters;

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        {query.trim() ? `Search Results for "${query}"` : "All Characters"}
      </h1>
      <p className="mb-6 text-gray-600">
        {filtered.length} character{filtered.length !== 1 ? "s" : ""} found
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {filtered.map((c) => (
          <Link
            key={c.id}
            to={`/character/${c.id}`}
            className="block p-6 border border-gray-200 rounded-lg hover:bg-gray-50 hover:shadow-md transition-all duration-200"
          >
            <img
              src={`https://cdn.thesimpsonsapi.com/500${c.portrait_path}`}
              alt={c.name}
              className="w-32 h-32 object-cover mx-auto rounded-lg shadow-sm"
            />
            <p className="text-center mt-4 font-semibold text-gray-800">{c.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
