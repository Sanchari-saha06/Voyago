const form = document.getElementById("planner-form");
const loading = document.getElementById("loading");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    loading.style.display = "block";

    result.innerHTML = "";

    const destination = document.getElementById("destination").value.trim();
    const departure = document.getElementById("departure").value.trim();
    const duration = document.getElementById("duration").value.trim();
    const budget = document.getElementById("budget").value.trim();
    const travelDate = document.getElementById("month").value;
    const travelers = document.getElementById("travelers").value;
    const requests = document.getElementById("requests").value.trim();

    const travelType =
        document.querySelector('input[name="type"]:checked')?.value || "Not specified";

    const interests = [];

    document
        .querySelectorAll('.planner-options input[type="checkbox"]:checked')
        .forEach(item => interests.push(item.value));

    try {

        const response = await fetch("http://localhost:3000/api/plan-trip", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                destination,
                departure,
                duration,
                budget,
                travelDate,
                travelers,
                travelType,
                interests,
                requests

            })

        });

        const data = await response.json();

        loading.style.display = "none";

        if (!response.ok) {

            result.innerHTML = `
                <div class="card" style="padding:30px;">
                    <h2>❌ Error</h2>
                    <p>${data.error || "Unable to generate itinerary."}</p>
                </div>
            `;

            return;
        }

        result.innerHTML = `
            <div class="planner-result card" style="padding:30px;">
                <h2>🌍 Your AI Travel Plan</h2>
                <hr style="margin:20px 0;">
                ${marked.parse(data.plan)}
            </div>
        `;

    }

    catch (err) {

        loading.style.display = "none";

        result.innerHTML = `
            <div class="card" style="padding:30px;">
                <h2>❌ Connection Error</h2>
                <p>${err.message}</p>
                <p>Make sure your Express server is running on port 3000.</p>
            </div>
        `;

    }

});