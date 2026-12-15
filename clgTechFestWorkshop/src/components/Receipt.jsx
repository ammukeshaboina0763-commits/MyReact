
function Receipt({ receipt, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-5">
      <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-3xl font-bold text-green-600">
          ✓
        </div>

        <h2 className="text-center text-2xl font-bold text-green-700">
          Booking Confirmed!
        </h2>

        <p className="mt-2 text-center text-sm text-slate-500">
          Your workshop seats have been successfully booked.
        </p>

        <div className="mt-6 space-y-3 rounded-xl bg-slate-50 p-4 text-sm">
          <p><strong>Student:</strong> {receipt.name}</p>
          <p><strong>Roll Number:</strong> {receipt.rollNumber}</p>
          <p><strong>Seats:</strong> {receipt.seats.join(", ")}</p>
          <p><strong>Subtotal:</strong> ₹{receipt.subtotal.toFixed(2)}</p>
          <p><strong>Discount:</strong> ₹{receipt.discount.toFixed(2)}</p>
          <p className="text-lg font-bold text-indigo-700">
            Total: ₹{receipt.total.toFixed(2)}
          </p>
          <p><strong>Date:</strong> {receipt.bookingDate}</p>
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full rounded-lg bg-indigo-600 py-3 font-bold text-white hover:bg-indigo-700"
        >
          Done
        </button>
      </div>
    </div>
  );
}

export default Receipt;
