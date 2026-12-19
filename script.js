
document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let from = document.getElementById("from").value.trim();
    let to = document.getElementById("to").value.trim();
    let date = document.getElementById("date").value;

    let result = document.getElementById("result");

    if (!from || !to || !date) {
        alert("Please fill all fields!");
        return;
    }

    if (from.toLowerCase() === to.toLowerCase()) {
        alert("From and To stations cannot be the same!");
        return;
    }

    let trains = [
        {
            from: "vijayapura",
            to: "bengaluru",
            number: "16535",
            name: "Gol Gumbaz Express",
            departure: "06:00 AM",
            arrival: "07:30 PM",
            seats: 45
        },
        {
            from: "vijayapura",
            to: "bengaluru",
            number: "17307",
            name: "Basava Express",
            departure: "08:15 AM",
            arrival: "09:45 PM",
            seats: 32
        },
        {
            from: "vijayapura",
            to: "bengaluru",
            number: "16589",
            name: "Rani Chennamma Express",
            departure: "10:00 AM",
            arrival: "10:30 PM",
            seats: 28
        }
    ];

    let availableTrains = trains.filter(function(train) {
        return train.from === from.toLowerCase() &&
               train.to === to.toLowerCase();
    });

    if (availableTrains.length === 0) {
        result.innerHTML = "<h2>No demo trains available for this route.</h2>";
        return;
    }

    let output = "<h2>Available Trains</h2>";

    availableTrains.forEach(function(train) {
        output += `
            <div class="train-card">
                <h3>${train.name}</h3>
                <p>Train Number: ${train.number}</p>
                <p>From: ${from}</p>
                <p>To: ${to}</p>
                <p>Journey Date: ${date}</p>
                <p>Departure: ${train.departure}</p>
                <p>Arrival: ${train.arrival}</p>
                <p>Available Seats: ${train.seats}</p>

                <button type="button"
                     onclick="bookTicket('${train.number}', '${train.name}', '${from}', '${to}', '${date}')">
                    Book Ticket
                </button>
            </div>
        `;
    });

    result.innerHTML = output;

});

function bookTicket(number, name, from, to, date) {

    document.getElementById("result").innerHTML = `
        <h2>Passenger Details</h2>

        <p>Train: ${name}</p>
        <p>Train Number: ${number}</p>
        <p>From: ${from}</p>
        <p>To: ${to}</p>
        <p>Journey Date: ${date}</p>

        <form id="passengerForm">

            <input type="text" id="passengerName"
                placeholder="Passenger Name" required>

            <input type="number" id="age"
                placeholder="Age" min="1" max="120" required>

            <select id="gender" required>
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
            </select>

            <input type="tel" id="mobile"
                placeholder="Mobile Number"
                pattern="[0-9]{10}" required>

            <button type="submit">Confirm Booking</button>

        </form>
    `;

    document.getElementById("passengerForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let passenger = document.getElementById("passengerName").value;
        let age = document.getElementById("age").value;
        let gender = document.getElementById("gender").value;
        let mobile = document.getElementById("mobile").value;

        let pnr = Math.floor(1000000000 + Math.random() * 9000000000);

        document.getElementById("result").innerHTML = `
            <h2>Booking Confirmed!</h2>
            <h3>Your Demo PNR: ${pnr}</h3>

            <p>Passenger: ${passenger}</p>
            <p>Age: ${age}</p>
            <p>Gender: ${gender}</p>
            <p>Mobile: ${mobile}</p>
            <p>Train: ${name}</p>
            <p>Train Number: ${number}</p>
            <p>From: ${from}</p>
            <p>To: ${to}</p>
            <p>Journey Date: ${date}</p>

            <button onclick="window.print()">Print Ticket</button>
        `;
    });
}


