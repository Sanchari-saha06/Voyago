document.addEventListener('DOMContentLoaded', () => {
    // Dark / Light Mode

    const toggle = document.getElementById("dark-mode-toggle");

    function updateNavbarBackground() {
        const nav = document.querySelector('.navbar');
        if (!nav) return;
        const isLight = document.body.classList.contains('light-mode');
        const scrolled = window.scrollY > 80;

        if (isLight) {
            nav.style.background = scrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.92)';
        } else {
            nav.style.background = scrolled ? 'rgba(15, 23, 42, 0.98)' : 'rgba(15, 23, 42, 0.95)';
        }
    }

    if(toggle){

        if(localStorage.getItem("theme")==="light"){

            document.body.classList.add("light-mode");

            toggle.textContent="☀️";

        }

        toggle.addEventListener("click",()=>{

            document.body.classList.toggle("light-mode");

            if(document.body.classList.contains("light-mode")){

                toggle.textContent="☀️";

                localStorage.setItem("theme","light");

            }else{

                toggle.textContent="🌙";

                localStorage.setItem("theme","dark");

            }

            updateNavbarBackground();

        });

    }

    // Navbar scroll effect (theme-aware)
    updateNavbarBackground();
    window.addEventListener('scroll', updateNavbarBackground);


    // Generate destination cards
const grid = document.getElementById("destinations-grid");

if (grid && typeof destinations !== "undefined") {

    destinations.forEach(async (destination) => {

    // Get image from Pexels
    const [imageUrl, description] = await Promise.all([
        getDestinationImage(destination.name),
        getDestinationDescription(destination.name)
    ]);

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${imageUrl}" alt="${destination.name}">

        <div class="card-content">
            <span class="rating">⭐ ${destination.rating}</span>

            <h3>${destination.name}, ${destination.country}</h3>

            <p>${description.substring(0, 120)}...</p>

            <p class="price">
                From <strong>${destination.price}</strong>
            </p>

            <a href="booking.html" class="btn-primary">
                View Details
            </a>
        </div>
    `;

    grid.appendChild(card);

});
}

// ===============================
// Date Picker - Prevent Past Dates
// ===============================

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

const minDate = `${year}-${month}-${day}`;

// Apply today's date as the minimum date
document.querySelectorAll('input[type="date"]').forEach(dateInput => {
    dateInput.setAttribute("min", minDate);
});


// ===============================
// Flight Dates
// ===============================

const flightForm = document.getElementById("flight-search-form");

if (flightForm) {

    const dateInputs = flightForm.querySelectorAll('input[type="date"]');

    if (dateInputs.length >= 2) {

        const departureDate = dateInputs[0];
        const returnDate = dateInputs[1];

        // Return date cannot be before departure date
        departureDate.addEventListener("change", () => {

            if (departureDate.value) {

                returnDate.min = departureDate.value;

                // Clear invalid return date
                if (
                    returnDate.value &&
                    returnDate.value < departureDate.value
                ) {
                    returnDate.value = "";
                }
            }

        });

    }

}


// ===============================
// Hotel Dates
// ===============================

const hotelForm = document.getElementById("hotel-search-form");

if (hotelForm) {

    const dateInputs = hotelForm.querySelectorAll('input[type="date"]');

    if (dateInputs.length >= 2) {

        const checkIn = dateInputs[0];
        const checkOut = dateInputs[1];

        // Check-out cannot be before check-in
        checkIn.addEventListener("change", () => {

            if (checkIn.value) {

                checkOut.min = checkIn.value;

                // Clear invalid check-out date
                if (
                    checkOut.value &&
                    checkOut.value < checkIn.value
                ) {
                    checkOut.value = "";
                }
            }

        });

    }

}

});