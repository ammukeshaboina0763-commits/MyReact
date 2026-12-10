/**
 * Displays a single recipe card with photo, name, category, cuisine, and save toggle.
 */
function MealCard({ meal, isFavorite, onToggleFavorite }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-3">
          <h2 className="text-lg font-semibold leading-snug text-stone-900">
            {meal.strMeal}
          </h2>

          <div className="flex flex-wrap gap-2 text-xs font-medium">
            {meal.strCategory && (
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-amber-800">
                {meal.strCategory}
              </span>
            )}
            {meal.strArea && (
              <span className="rounded-full bg-stone-100 px-2.5 py-1 text-stone-700">
                {meal.strArea}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(meal.idMeal)}
          className={`w-full cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            isFavorite
              ? 'bg-amber-500 text-white shadow-sm hover:bg-amber-600'
              : 'border border-stone-300 bg-stone-50 text-stone-800 hover:bg-stone-100'
          }`}
        >
          {isFavorite ? 'Saved' : 'Save'}
        </button>
      </div>
    </article>
  )
}

export default MealCard
