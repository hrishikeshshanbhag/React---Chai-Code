import { useEffect } from "react";
import { useState } from "react";

function App() {
  const [jokes, setJokes] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const getJokes = async () => {
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomjokes",
          { signal: controller.signal },
        );
        const data = await response.json();
        setJokes(data.data.data);
      } catch (error) {
        if (error.message !== "AbortError") {
          setError(error.message);
        }
      }
    };
    getJokes();
    return () => {
      controller.abort();
    };
  }, []);
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-950 via-slate-950 to-cyan-950 px-4 py-12 text-slate-100">
      <section className="w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-violet-950/50 backdrop-blur sm:p-10">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Daily Laughs
        </p>
        <h1 className="mt-3 text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Joke Viewer
        </h1>

        <div className="mt-8 space-y-4">
          {jokes.map((joke) => (
            <article
              key={joke.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-300/60 hover:bg-white/10"
            >
              <p className="text-lg leading-relaxed text-slate-100 sm:text-xl">
                {joke.id} - {joke.content}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {joke.categories.map((category, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-200"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
