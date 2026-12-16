import Search from "./search";
import { useState, useEffect } from "react";
import Movielist from "./Movielist";

function Movie() {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [requestId, setRequestId] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const apiKey = import.meta.env.VITE_OMDB_API_KEY;

  function handleSearch(searchTerm) {
    const query = searchTerm.trim();
    setError("");
    setData([]);
    setPage(1);
    setHasMore(false);
    setInput(query);

    if (!query) {
      setLoading(false);
      return;
    }

    if (!apiKey) {
      setError("Set VITE_OMDB_API_KEY in your environment to search movies.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setRequestId((current) => current + 1);
  }

  function handleLoadMore() {
    if (!loading && hasMore) {
      setLoading(true);
      setPage((current) => current + 1);
    }
  }

  useEffect(() => {
    const searchTerm = input.trim();
    if (!searchTerm || !apiKey) {
      return;
    }

    const controller = new AbortController();

    async function searchMovies() {
      try {
        const params = new URLSearchParams({
          apikey: apiKey,
          s: searchTerm,
          page: String(page),
        });
        const response = await fetch(`https://www.omdbapi.com/?${params}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Movie search failed (${response.status}).`);
        }

        const result = await response.json();
        if (result.Response === "False") {
          if (page === 1) {
            setData([]);
          }
          setHasMore(false);
          setError(result.Error || "No movies found.");
          return;
        }

        const movies = result.Search || [];
        setData((current) => (page === 1 ? movies : [...current, ...movies]));
        setHasMore(Number(result.totalResults) > page * 10 && page < 100);
        setError("");
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setHasMore(false);
          setError(fetchError.message || "Unable to search for movies.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    searchMovies();
    return () => controller.abort();
  }, [apiKey, input, page, requestId]);

  const showresult = data.map((movie) => (
    <Movielist
      key={movie.imdbID}
      poster={movie.Poster}
      title={movie.Title}
      year={movie.Year}
    />
  ));

  return (
    <div>
      <h1>Search Movies</h1>
      <Search getinput={handleSearch} />
      {loading && data.length === 0 && <p>Searching...</p>}
      {error && <p role="alert">{error}</p>}
      <div className="movie-container">{showresult}</div>
      {hasMore && (
        <button type="button" onClick={handleLoadMore} disabled={loading}>
          {loading ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}

export default Movie;