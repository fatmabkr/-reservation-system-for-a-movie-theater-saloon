let currentUser = null;
let seatMatrix = [];
let selectedSeats = [];
let reservedSeats = [];

const userForm = document.getElementById("userForm");
const reservationPanel = document.getElementById("reservationPanel");
const userFullName = document.getElementById("userFullName");
const totalPrice = document.getElementById("totalPrice");
const selectedSeatList = document.getElementById("selectedSeatList");

const rowsInput = document.getElementById("rows");
const colsInput = document.getElementById("cols");
const setSeatsBtn = document.getElementById("setSeatsBtn");
const seatContainer = document.getElementById("seatContainer");
const confirmBtn = document.getElementById("confirmBtn");
const switchUserBtn = document.getElementById("switchUserBtn");

function getTicketPrice(age) {
  if (age < 18) return 10;
  if (age < 26) return 15;
  if (age < 65) return 25;
  return 10;
}

function createSeatMatrix(rows, cols) {
  const matrix = [];

  for (let i = 0; i < rows; i++) {
    const row = [];
    const rowLetter = String.fromCharCode(65 + i);

    for (let j = 1; j <= cols; j++) {
      row.push(`${rowLetter}${j}`);
    }

    matrix.push(row);
  }

  return matrix;
}

function updateReservationPanel() {
  selectedSeatList.innerHTML = "";

  if (selectedSeats.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No seat selected.";
    selectedSeatList.appendChild(li);
  } else {
    for (const seat of selectedSeats) {
      const li = document.createElement("li");
      li.textContent = seat;
      selectedSeatList.appendChild(li);
    }
  }

  const total = currentUser ? selectedSeats.length * currentUser.ticketPrice : 0;
  totalPrice.textContent = `Total Price: $${total}`;
  userFullName.textContent = currentUser
    ? `${currentUser.name} ${currentUser.surname} (${currentUser.role})`
    : "-";
}

function resetReservationState() {
  selectedSeats = [];
  updateReservationPanel();
  renderSeats();
}

function toggleSeatSelection(seatId) {
  if (reservedSeats.includes(seatId)) {
    alert("Seat already reserved.");
    return;
  }

  const index = selectedSeats.indexOf(seatId);

  if (index === -1) {
    selectedSeats.push(seatId);
  } else {
    selectedSeats.splice(index, 1);
  }

  updateReservationPanel();
  renderSeats();
}

function renderSeats() {
  seatContainer.innerHTML = "";

  if (seatMatrix.length === 0) {
    seatContainer.innerHTML =
      '<p class="placeholder-text">Seating arrangement has not been created yet.</p>';
    return;
  }

  for (let i = 0; i < seatMatrix.length; i++) {
    const rowDiv = document.createElement("div");
    rowDiv.classList.add("seat-row");

    const rowLabel = document.createElement("span");
    rowLabel.classList.add("row-label");
    rowLabel.textContent = String.fromCharCode(65 + i);
    rowDiv.appendChild(rowLabel);

    for (let j = 0; j < seatMatrix[i].length; j++) {
      const seatId = seatMatrix[i][j];
      const seatBtn = document.createElement("button");

      seatBtn.textContent = seatId;
      seatBtn.type = "button";
      seatBtn.classList.add("seat");

      if (reservedSeats.includes(seatId)) {
        seatBtn.classList.add("reserved");
      } else if (selectedSeats.includes(seatId)) {
        seatBtn.classList.add("selected");
      } else {
        seatBtn.classList.add("available");
      }

      seatBtn.addEventListener("click", function () {
        if (!currentUser) {
          alert("Please submit user information first.");
          return;
        }

        if (currentUser.role === "admin") {
          alert("Admin cannot reserve seats. Please log in as a user.");
          return;
        }

        if (seatMatrix.length === 0) {
          alert("Seating arrangement has not been created yet.");
          return;
        }

        if (reservedSeats.includes(seatId)) {
          alert("Seat already reserved.");
          return;
        }

        toggleSeatSelection(seatId);
      });

      rowDiv.appendChild(seatBtn);
    }

    seatContainer.appendChild(rowDiv);
  }
}

function isValidName(value) {
  return /^[A-Za-z\s]+$/.test(value);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

userForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const surname = document.getElementById("surname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const ageValue = document.getElementById("age").value.trim();
  const age = Number(ageValue);

  if (!isValidName(name)) {
    alert("Name must contain letters only.");
    return;
  }

  if (!isValidName(surname)) {
    alert("Surname must contain letters only.");
    return;
  }

  if (!isValidEmail(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!/^[0-9]{10,11}$/.test(phone)) {
    alert("Phone number must contain 10 or 11 digits.");
    return;
  }

  if (ageValue === "") {
    alert("Age cannot be empty.");
    return;
  }

  if (Number.isNaN(age) || age < 0 || age > 120) {
    alert("Please enter a valid age between 0 and 120.");
    return;
  }

  const role = email === "admin@admin.com" ? "admin" : "user";
  const ticketPrice = getTicketPrice(age);

  currentUser = {
    name,
    surname,
    email,
    phone,
    age,
    role,
    ticketPrice
  };

  selectedSeats = [];
  reservationPanel.classList.remove("inactive");
  updateReservationPanel();
  renderSeats();

  alert(
    `Current user set successfully.\nRole: ${currentUser.role}\nTicket Price: $${currentUser.ticketPrice}`
  );
});

setSeatsBtn.addEventListener("click", function () {
  if (!currentUser) {
    alert("Please submit user information first.");
    return;
  }

  if (currentUser.role !== "admin") {
    alert("Only admin can create the seating arrangement.");
    return;
  }

  const rows = Number(rowsInput.value);
  const cols = Number(colsInput.value);

  if (
    Number.isNaN(rows) ||
    Number.isNaN(cols) ||
    rows < 1 ||
    cols < 1 ||
    rows > 15 ||
    cols > 15
  ) {
    alert("Please enter valid row and column values between 1 and 15.");
    return;
  }

  selectedSeats = [];
  seatMatrix = createSeatMatrix(rows, cols);
  renderSeats();
  updateReservationPanel();
});

confirmBtn.addEventListener("click", function () {
  if (!currentUser) {
    alert("Please submit user information first.");
    return;
  }

  if (currentUser.role === "admin") {
    alert("Admin cannot confirm a reservation.");
    return;
  }

  if (seatMatrix.length === 0) {
    alert("Seating arrangement has not been created yet.");
    return;
  }

  if (selectedSeats.length === 0) {
    alert("Please select at least one seat.");
    return;
  }

  const totalAmount = selectedSeats.length * currentUser.ticketPrice;

  const message =
    `Dear ${currentUser.name} ${currentUser.surname}\n` +
    `Selected Seats:\n${selectedSeats.join("\n")}\n` +
    `Total amount is $${totalAmount}\n` +
    `Would you like to complete your purchase?`;

  const isConfirmed = confirm(message);

  if (isConfirmed) {
    reservedSeats.push(...selectedSeats);
    reservedSeats = [...new Set(reservedSeats)];
    resetReservationState();
    alert("Reservation completed successfully.");
  }
});

switchUserBtn.addEventListener("click", function () {
  const wantsSwitch = confirm(
    "Do you want to switch user? Reserved seats will stay saved."
  );

  if (!wantsSwitch) return;

  currentUser = null;
  selectedSeats = [];

  document.getElementById("name").value = "";
  document.getElementById("surname").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("age").value = "";

  reservationPanel.classList.add("inactive");
  updateReservationPanel();
  renderSeats();
});