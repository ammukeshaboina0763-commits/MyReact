
function Seat({ seat, status, onClick }) {
  const styles = {
    available:
      "border border-slate-300 bg-slate-50 text-slate-700 hover:border-blue-500 hover:bg-blue-50",

    selected:
      "border border-blue-600 bg-blue-600 text-white shadow-md",

    booked:
      "cursor-not-allowed border border-slate-500 bg-slate-500 text-white",
  };

  return (
    <button
      onClick={onClick}
      disabled={status === "booked"}
      title={`${seat} - ${status}`}
      className={`flex h-11 w-11 items-center justify-center rounded-lg text-xs font-bold transition sm:h-12 sm:w-12 ${styles[status]}`}
    >
      {status === "booked" ? "🔒" : seat}
    </button>
  );
}

export default Seat;
