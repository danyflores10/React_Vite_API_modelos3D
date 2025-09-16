import { useState } from "react";
import { useSketchfabSearch } from "../hooks/useSketchfabSearch";
import SearchBar from "../components/SearchBar";
import ModelsGrid from "../components/ModelsGrid";
import Spinner from "../components/Spinner";
import ErrorBanner from "../components/ErrorBanner";

export default function Home() {
  const { setQuery, items, loading, error } = useSketchfabSearch();
  const [pending, setPending] = useState(""); // lo que escribe el usuario

  const doSearch = () => setQuery(pending);
  const clearSearch = () => {
    setPending("");
    setQuery("");
  };

  return (
    <main className="container">
      <section className="hero">
        <h2>Explora Modelos 3D</h2>
        <p className="muted">
          Búsqueda profesional de modelos públicos en Sketchfab con Axios.
        </p>

        <SearchBar
          value={pending}
          onChange={setPending}
          onSubmit={doSearch}
          onClear={clearSearch}
        />
      </section>

      {error && <ErrorBanner message={error} />}
      {loading ? <Spinner /> : <ModelsGrid items={items} />}
    </main>
  );
}
