// Fetch rooms from backend
async function fetchRooms() {
  const response = await fetch("/rooms"); // GET request to your Room API
  const rooms = await response.json();
  const tbody = document.querySelector("#roomTable tbody");
  tbody.innerHTML = "";

  rooms.forEach((room) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${room.roomNumber}</td>
        <td>${room.type}</td>
        <td>${room.status}</td>
        <td>${room.customer || "-"}</td>
        <td>${room.checkIn || "-"}</td>
        <td>${room.checkOut || "-"}</td>
      `;
    tbody.appendChild(tr);
  });
}

// On page load
fetchRooms();

// Booking form submission
document.getElementById("bookingForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const roomNumber = parseInt(document.getElementById("roomNumber").value);
  const customerName = document.getElementById("customerName").value;
  const checkIn = document.getElementById("checkIn").value;
  const checkOut = document.getElementById("checkOut").value;

  const response = await fetch("/rooms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ roomNumber, type: "Single", price: 1000 }), // example price/type
  });

  if (response.ok) {
    alert("Room booked successfully!");
    fetchRooms(); // refresh table
  } else {
    const err = await response.json();
    alert("Error: " + err.error);
  }
});
