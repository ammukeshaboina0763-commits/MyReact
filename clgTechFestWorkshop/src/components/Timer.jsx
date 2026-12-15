
function Timer({ remainingTime, active }) {
  const minutes = String(
    Math.floor(remainingTime / 60)
  ).padStart(2, "0");

  const seconds = String(
    remainingTime % 60
  ).padStart(2, "0");

  return (
    <div className={`rounded-xl border p-5 text-center ${
      active
        ? "border-red-200 bg-red-50 text-red-700"
        : "border-amber-200 bg-amber-50 text-amber-800"
    }`}>
      <p className="font-semibold">
        ⏱ Time Left to Confirm
      </p>

      <h2 className="my-2 text-4xl font-bold">
        {minutes}:{seconds}
      </h2>

      <p className="text-xs">
        {active
          ? "Complete your booking before time expires."
          : "Select your first seat to start the timer."}
      </p>
    </div>
  );
}

export default Timer;
