const PEXELS_API_KEY = "vbfx0hhaNbwsJiEhZTBNjxHWdDuq9ZNGJ1C4D71zDnUdZsbKqXbGlQkB";

async function getDestinationImage(destinationName) {
    try {
        const response = await fetch(
            `https://api.pexels.com/v1/search?query=${encodeURIComponent(destinationName)}&per_page=1`,
            {
                headers: {
                    Authorization: PEXELS_API_KEY
                }
            }
        );

        const data = await response.json();

        if (data.photos && data.photos.length > 0) {
            return data.photos[0].src.large;
        }

        return "https://via.placeholder.com/600x400?text=No+Image";
    } catch (error) {
        console.error("Pexels Error:", error);
        return "https://via.placeholder.com/600x400?text=Error";
    }
}

// ---------- HOME PAGE IMAGES ----------
async function loadHomeImages() {
    const places = [
        { id: "home-paris-img", name: "Paris" },
        { id: "home-bali-img", name: "Bali" },
        { id: "home-dubai-img", name: "Dubai" }
    ];

    for (const place of places) {
        const img = document.getElementById(place.id);

        if (img) {
            img.src = await getDestinationImage(place.name);
            img.alt = place.name;
        }
    }
}

// Run automatically when the page loads
document.addEventListener("DOMContentLoaded", loadHomeImages);