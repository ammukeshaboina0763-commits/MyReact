
import Seat from "./Seat";

function SeatMap({
  allSeats,
  bookedSeats,
  selectedSeats,
  onSeatClick,
}) {
  const rows = ["A", "B", "C", "D"];

  return (
    <div>
      <div className="mx-auto mb-12 w-4/5 rounded-t-[50%] rounded-b-lg border-b-4 border-indigo-500 bg-indigo-100 py-4 text-center text-xs font-bold tracking-wider text-indigo-800">
        WORKSHOP STAGE / PROJECTOR
      </div>

      <div className="flex flex-col gap-5">
        {rows.map((row) => (
          <div
            key={row}
            className="flex items-center justify-center gap-2 sm:gap-3"
          >
            <span className="w-5 font-bold text-slate-500">
              {row}
            </span>

            {allSeats
              .filter((seat) => seat.startsWith(row))
              .map((seat) => {
                let status = "available";

                if (bookedSeats.includes(seat)) {
                  status = "booked";
                } else if (selectedSeats.includes(seat)) {
                  status = "selected";
                }

                return (
                  <Seat
                    key={seat}
                    seat={seat}
                    status={status}
                    onClick={() => onSeatClick(seat)}
                  />
                );
              })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SeatMap;
