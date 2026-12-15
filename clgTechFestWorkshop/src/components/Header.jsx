
function Header({ available, booked }) {
  return (
    <header className="flex flex-col justify-between gap-4 border-b bg-white px-6 py-5 sm:flex-row sm:items-center sm:px-10">
      <div>
        <h1 className="text-xl font-bold text-indigo-900">
          Hands-On Full-Stack & AI Bootcamp
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          📍 Main Auditorium | College Tech-Fest 2026
        </p>
      </div>

      <div className="flex gap-3">
        <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
          {available} Available
        </span>

        <span className="rounded-full bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
          {booked} Booked
        </span>
      </div>
    </header>
  );
}

export default Header;
