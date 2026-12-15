
import { useEffect, useState } from "react";
import Header from "./components/Header";
import SeatMap from "./components/SeatMap";
import Timer from "./components/Timer";
import Checkout from "./components/Checkout";
import Receipt from "./components/Receipt";

const allSeats = ["A", "B", "C", "D"].flatMap((row) =>
  Array.from({ length: 6 }, (_, index) => `${row}${index + 1}`)
);

const HOLD_DURATION = 5 * 60 * 1000;
const TICKET_PRICE = 150;
const initialBookedSeats = ["A1", "A2", "A3", "A4", "A5", "A6"];

function App() {
  const [bookedSeats, setBookedSeats] = useState(() => {
    const saved = localStorage.getItem("techFestBookedSeats");
    return saved ? JSON.parse(saved) : initialBookedSeats;
  });

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [deadline, setDeadline] = useState(null);
  const [remainingTime, setRemainingTime] = useState(300);

  const [studentName, setStudentName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "techFestBookedSeats",
      JSON.stringify(bookedSeats)
    );
  }, [bookedSeats]);

  // Countdown timer
  useEffect(() => {
    if (deadline === null) return;

    const updateTimer = () => {
      const seconds = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
      );

      setRemainingTime(seconds);

      if (Date.now() >= deadline) {
        setSelectedSeats([]);
        setDeadline(null);
        setRemainingTime(300);
        setMessage("Time expired! Your seats are available again.");
      }
    };

    updateTimer();

    const intervalId = setInterval(updateTimer, 1000);

    return () => clearInterval(intervalId);
  }, [deadline]);

  // Seat selection
  const handleSeatClick = (seat) => {
    if (bookedSeats.includes(seat)) return;

    setMessage("");

    if (selectedSeats.includes(seat)) {
      const updated = selectedSeats.filter(
        (item) => item !== seat
      );

      setSelectedSeats(updated);

      if (updated.length === 0) {
        setDeadline(null);
        setRemainingTime(300);
      }

      return;
    }

    if (selectedSeats.length === 0) {
      setDeadline(Date.now() + HOLD_DURATION);
    }

    setSelectedSeats((previous) => [...previous, seat]);
  };

  // Price calculation
  const subtotal = selectedSeats.length * TICKET_PRICE;

  const discount =
    selectedSeats.length >= 3 ? subtotal * 0.15 : 0;

  const total = subtotal - discount;

  // Confirm booking
  const handleBooking = () => {
    if (selectedSeats.length === 0) {
      setMessage("Please select at least one seat.");
      return;
    }

    if (!studentName.trim() || !rollNumber.trim()) {
      setMessage("Please enter your name and roll number.");
      return;
    }

    if (deadline !== null && Date.now() >= deadline) {
      setSelectedSeats([]);
      setDeadline(null);
      setRemainingTime(300);
      setMessage("Time expired! Please select seats again.");
      return;
    }

    const booking = {
      name: studentName.trim(),
      rollNumber: rollNumber.trim(),
      seats: [...selectedSeats],
      subtotal,
      discount,
      total,
      bookingDate: new Date().toLocaleString(),
    };

    setBookedSeats((previous) => [
      ...new Set([...previous, ...selectedSeats]),
    ]);

    setSelectedSeats([]);
    setDeadline(null);
    setRemainingTime(300);

    setStudentName("");
    setRollNumber("");
    setMessage("");
    setReceipt(booking);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header
        available={allSeats.length - bookedSeats.length}
        booked={bookedSeats.length}
      />

      <main className="mx-auto max-w-7xl px-5 py-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[60%_40%]">

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800">
              Auditorium Seat Selection
            </h2>

            <p className="mb-8 mt-2 text-sm text-slate-500">
              Choose your preferred seats for the workshop.
            </p>

            <SeatMap
              allSeats={allSeats}
              bookedSeats={bookedSeats}
              selectedSeats={selectedSeats}
              onSeatClick={handleSeatClick}
            />

            <div className="mt-8 flex flex-wrap justify-center gap-5 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <i className="h-3 w-3 rounded bg-slate-100 ring-1 ring-slate-300" />
                Available
              </span>

              <span className="flex items-center gap-2">
                <i className="h-3 w-3 rounded bg-blue-600" />
                Selected
              </span>

              <span className="flex items-center gap-2">
                <i className="h-3 w-3 rounded bg-slate-500" />
                Booked
              </span>
            </div>
          </section>

          <aside className="flex flex-col gap-5">
            <Timer
              remainingTime={remainingTime}
              active={deadline !== null}
            />

            <Checkout
              selectedSeats={selectedSeats}
              studentName={studentName}
              setStudentName={setStudentName}
              rollNumber={rollNumber}
              setRollNumber={setRollNumber}
              subtotal={subtotal}
              discount={discount}
              total={total}
              message={message}
              onConfirm={handleBooking}
            />
          </aside>

        </div>
      </main>

      {receipt && (
        <Receipt
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}
    </div>
  );
}

export default App;
