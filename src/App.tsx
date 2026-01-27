import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CharactersProvider } from "./context/CharactersContext";
import Layout from "./components/Layout";
import Home from "./components/Home";
import SearchResults from "./components/SearchResults";
import CharacterDetails from "./components/CharacterDetails";

function App() {
  return (
    <CharactersProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/character/:id" element={<CharacterDetails />} />
          </Routes>
        </Layout>
      </Router>
    </CharactersProvider>
  );
}

export default App;
