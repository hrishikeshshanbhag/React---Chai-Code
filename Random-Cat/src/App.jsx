import { useEffect, useState } from "react";

function App() {
  const [cat, setCat] = useState({});
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const getCats = async () => {
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/cats/cat/random",
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Unable to fetch a cat right now.");
        const data = await response.json();
        setCat(data.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      }
    };
    getCats();
    return () => {
      controller.abort();
    };
  }, []);
  return (
    <main className='flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 px-4 py-10 text-stone-800'>
      <section className='w-full max-w-4xl overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-2xl shadow-orange-950/10'>
        {error ? (
          <p className='m-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-red-700'>
            {error}
          </p>
        ) : (
          <div className='grid md:grid-cols-2'>
            <div className='min-h-72 bg-orange-100'>
              {cat.image ? (
                <img
                  src={cat.image}
                  alt={cat.name || "Random cat"}
                  className='h-full min-h-72 w-full object-cover'
                />
              ) : (
                <div className='flex min-h-72 items-center justify-center text-sm font-medium text-orange-600'>
                  Finding a cat...
                </div>
              )}
            </div>
            <div className='flex flex-col justify-center p-7 sm:p-10'>
              <p className='text-sm font-bold uppercase tracking-[0.25em] text-orange-500'>
                Cat of the moment
              </p>
              <h1 className='mt-3 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl'>
                {cat.name || "Random Cat"}
              </h1>
              <p className='mt-5 leading-relaxed text-stone-600'>
                {cat.description || "Loading this cat's story..."}
              </p>
              <dl className='mt-7 grid grid-cols-2 gap-3 text-sm'>
                <div className='rounded-xl bg-orange-50 p-3'>
                  <dt className='font-semibold text-orange-700'>Temperament</dt>
                  <dd className='mt-1 text-stone-600'>
                    {cat.temperament || "—"}
                  </dd>
                </div>
                <div className='rounded-xl bg-orange-50 p-3'>
                  <dt className='font-semibold text-orange-700'>Life span</dt>
                  <dd className='mt-1 text-stone-600'>
                    {cat.life_span ? `${cat.life_span} years` : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
