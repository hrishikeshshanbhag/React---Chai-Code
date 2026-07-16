import { useEffect, useState } from "react";
import Recipe from "./components/Recipe";

function App() {
  const [meals, setMeals] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const getMeals = async () => {
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/meals",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Unable to load meals. Please try again.");
        }

        const data = await response.json();
        setMeals(data?.data?.data ?? []);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    getMeals();
    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-10 text-stone-900 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
            Recipe collection
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Discover your next meal
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-stone-600">
            Explore comforting classics and dishes from around the world.
          </p>
        </header>

        {isLoading && (
          <p className="py-16 text-center text-lg text-stone-600">Loading meals…</p>
        )}

        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-red-700">
            {error}
          </p>
        )}

        {!isLoading && !error && (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {meals.map((meal) => (
              <Recipe
                key={meal.idMeal}
                meal={meal.strMeal}
                mealArea={meal.strArea}
                category={meal.strCategory}
                instructions={meal.strInstructions}
                thumbnail={meal.strMealThumb}
              />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default App;
