// ui.js - user-facing output: the message texts and the page rendering.
// Every user-supplied value is written with textContent, never innerHTML.

function formatResult(result) {
  if (result.ok) {
    return `Booked ${result.booking.seats} seat(s) for ${result.booking.nickname}. Seats left: ${result.seatsLeft}`;
  }
  switch (result.error) {
    case "BAD_NICKNAME":
      return "Enter a nickname of 2-20 letters or digits.";
    case "BAD_SEATS":
      return "Choose 1 to 4 seats.";
    case "DUPLICATE":
      return "This nickname already has a booking.";
    case "NOT_ENOUGH":
      return `Not enough seats: only ${result.seatsLeft} left.`;
    default:
      return "Something went wrong. Nothing was booked.";
  }
}

function render(state, result) {
  document.getElementById("seats-left").textContent = String(state.seatsLeft);
  document.getElementById("capacity").textContent = String(state.capacity);

  const list = document.getElementById("bookings");
  list.replaceChildren();
  for (const b of state.bookings) {
    const li = document.createElement("li");
    li.textContent = `${b.nickname} - ${b.seats} seat(s)`;
    list.appendChild(li);
  }

  const msg = document.getElementById("message");
  if (result) {
    msg.textContent = formatResult(result);
    msg.className = result.ok ? "msg ok" : "msg error";
  }
}

function start() {
  let state = createEvent();
  const form = document.getElementById("booking-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = book(state, form.nickname.value, form.seats.value);
    state = result.state;
    render(state, result);
    if (result.ok) form.reset();
  });
  render(state, null);
}

if (typeof module !== "undefined") {
  module.exports = { formatResult };
} else {
  document.addEventListener("DOMContentLoaded", start);
}
