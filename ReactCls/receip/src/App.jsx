import { useEffect, useState } from 'react'
import axios from 'axios'
import MealCard from './components/MealCard.jsx'

const API_URL = 'https://api.freeapi.app/api/v1/public/meals?page=1&limit=20'
const FALLBACK_API_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s='
const FAVORITES_KEY = 'recipe_finder_favorites'

async function getRecipesFromApi() {
  try {
    const response = await axios.get(API_URL)
    const primaryMeals = response.data?.data?.data
    if (Array.isArray(primaryMeals)) {
      return primaryMeals
    }
  } catch {
    // Primary FreeAPI host can refuse connections; fall back to TheMealDB
  }

  const fallbackResponse = await axios.get(FALLBACK_API_URL)
  const fallbackMeals = fallbackResponse.data?.meals
  if (!Array.isArray(fallbackMeals)) {
    throw new Error('Unexpected API response format')
  }
  return fallbackMeals.slice(0, 20)
}

function loadSavedFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function App() {
  const [meals, setMeals] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState(loadSavedFavorites)
  const [category, setCategory] = useState('All')

  useEffect(() => {
    let ignore = false

    async function fetchMeals() {
      setIsLoading(true)
      setError('')

      try {
        const fetchedMeals = await getRecipesFromApi()

        if (!ignore) {
          setMeals(fetchedMeals)
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err?.message
              ? `Could not load recipes: ${err.message}`
              : 'Could not load recipes. Please try again later.',
          )
        }
      } finally {
        if (!ignore) {
          setIsLoading(false)
        }
      }
    }

    fetchMeals()

    return () => {
      ignore = true
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [favorites])

  function handleToggleFavorite(idMeal) {
    setFavorites((prev) =>
      prev.includes(idMeal)
        ? prev.filter((id) => id !== idMeal)
        : [...prev, idMeal],
    )
  }

  // Derived on each render rather than stored in state
  const categories = [
    'All',
    ...new Set(meals.map((meal) => meal.strCategory).filter(Boolean)),
  ]

  const normalizedSearch = search.trim().toLowerCase()
  const filteredMeals = meals.filter((meal) => {
    const matchesCategory =
      category === 'All' || meal.strCategory === category
    const matchesSearch = (meal.strMeal ?? '')
      .toLowerCase()
      .includes(normalizedSearch)
    return matchesCategory && matchesSearch
  })

  const favoritesCount = favorites.length

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              Recipe Finder
            </h1>
            <p className="mt-0.5 text-sm text-stone-500">
              Browse meals, filter by category, and save your favorites.
            </p>
          </div>

          <div
            className="shrink-0 rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900"
            aria-live="polite"
          >
            Favorites: {favoritesCount}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <section className="mb-8 space-y-4">
          <div className="relative">
            <label htmlFor="recipe-search" className="sr-only">
              Search recipes by name
            </label>
            <input
              id="recipe-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes by name..."
              className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-900 placeholder-stone-400 shadow-xs transition focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-stone-500 hover:bg-stone-100 hover:text-stone-700"
              >
                Clear
              </button>
            )}
          </div>

          {!isLoading && !error && categories.length > 1 && (
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter recipes by category"
            >
              {categories.map((cat) => {
                const isSelected = category === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setCategory(cat)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                      isSelected
                        ? 'bg-stone-900 text-white shadow-xs'
                        : 'border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-100'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          )}
        </section>

        {isLoading && (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center shadow-xs">
            <p className="text-base font-medium text-stone-600">
              Loading recipes...
            </p>
          </div>
        )}

        {!isLoading && error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-800"
          >
            <p className="font-semibold">{error}</p>
          </div>
        )}

        {!isLoading && !error && filteredMeals.length === 0 && (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center shadow-xs">
            <p className="text-base font-medium text-stone-600">
              No recipes match your search.
            </p>
          </div>
        )}

        {!isLoading && !error && filteredMeals.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMeals.map((meal) => (
              <MealCard
                key={meal.idMeal}
                meal={meal}
                isFavorite={favorites.includes(meal.idMeal)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
