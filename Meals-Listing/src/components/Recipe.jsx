function Recipe({ meal, category, mealArea, instructions, thumbnail }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <img
        src={thumbnail}
        alt={meal}
        className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
            {category}
          </span>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-stone-600">
            {mealArea}
          </span>
        </div>
        <h2 className="text-xl font-bold text-stone-900">{meal}</h2>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-stone-600">
          {instructions}
        </p>
      </div>
    </article>
  );
}

export default Recipe;
