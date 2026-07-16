import { useEffect, useState } from "react";
import Card from "./components/Card";
function App() {
  const [quotes, setQuotes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");
  useEffect(() => {
    setLoading(true);
    const controller = new AbortController();
    const getQuotes = async () => {
      try {
        const response = await fetch(
          `https://api.freeapi.app/api/v1/public/quotes?page=${page}`,
          { signal: controller.signal },
        );
        const data = await response.json();
        setQuotes(data.data.data);
        setTotalPages(data.data.totalPages);
      } catch (error) {
        if (error.message !== "AbortError") {
          setError(error.message);
        }
      } finally {
        setLoading(false);
      }
    };
    getQuotes();
    return () => {
      controller.abort();
    };
  }, [page]);
  return (
    <main className='min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-8'>
      {error && <p className='text-red'>{error}</p>}
      <h1 className='text-5xl text-center mb-8 font-800'>Quotes listing</h1>
      <section className='mx-auto grid max-w-5xl gap-5 md:grid-cols-2'>
        {quotes.map((quote) => (
          <Card
            author={quote.author}
            content={quote.content}
            authorSlug={quote.authorSlug}
            tags={quote.tags}
            dateAdded={quote.dateAdded}
            dateModified={quote.dateModified}
            key={quote.id}
          />
        ))}
      </section>
      <div className='mx-auto mt-8 flex max-w-5xl justify-center gap-3'>
        <button
          className='rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-lg transition hover:border-cyan-400 hover:bg-slate-800 disabled:cursor-not-allowed'
          onClick={() => {
            if (page <= 1) return;
            setPage((currentPage) => currentPage - 1);
          }}
        >
          ⏮️
        </button>
        <button
          className='rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-lg transition hover:border-cyan-400 hover:bg-slate-800 disabled:cursor-not-allowed'
          onClick={() => {
            if (page >= totalPages) return;
            setPage((currentPage) => currentPage + 1);
          }}
        >
          ⏭️
        </button>
      </div>
    </main>
  );
}

export default App;
