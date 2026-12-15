
function Checkout({
  selectedSeats,
  studentName,
  setStudentName,
  rollNumber,
  setRollNumber,
  subtotal,
  discount,
  total,
  message,
  onConfirm,
}) {
  const inputStyle =
    "w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-bold text-slate-800">
        Reservation Summary
      </h2>

      <div className="flex justify-between text-sm">
        <span className="text-slate-500">Selected Seats</span>
        <strong>{selectedSeats.length}</strong>
      </div>

      <div className="my-4 flex min-h-9 flex-wrap gap-2">
        {selectedSeats.length > 0 ? (
          selectedSeats.map((seat) => (
            <span
              key={seat}
              className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-semibold text-blue-700"
            >
              {seat}
            </span>
          ))
        ) : (
          <p className="text-sm text-slate-400">
            No seats selected yet.
          </p>
        )}
      </div>

      <hr className="my-4 border-slate-200" />

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-500">Ticket Price</span>
          <span>₹150 × {selectedSeats.length}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-500">Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-green-600">
          <span>
            {selectedSeats.length >= 3
              ? "15% Group Discount Applied"
              : "Group Discount"}
          </span>

          <span>- ₹{discount.toFixed(2)}</span>
        </div>

        <hr className="border-slate-200" />

        <div className="flex justify-between text-lg font-bold">
          <span>Total Amount</span>
          <span className="text-indigo-700">
            ₹{total.toFixed(2)}
          </span>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Select 3 or more seats to receive a 15% discount.
      </p>

      <hr className="my-5 border-slate-200" />

      <h3 className="mb-4 font-bold text-slate-800">
        Student Details
      </h3>

      <div className="space-y-3">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Student Name
          </label>

          <input
            className={inputStyle}
            type="text"
            placeholder="Enter your name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Roll Number
          </label>

          <input
            className={inputStyle}
            type="text"
            placeholder="Enter your roll number"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
          />
        </div>
      </div>

      {message && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {message}
        </p>
      )}

      <button
        onClick={onConfirm}
        disabled={selectedSeats.length === 0}
        className="mt-5 w-full rounded-lg bg-indigo-600 py-3 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
      >
        Confirm Booking
      </button>
    </div>
  );
}

export default Checkout;
