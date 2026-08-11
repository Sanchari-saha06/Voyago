document.addEventListener("DOMContentLoaded", async () => {

    const hotelLocations = [
        "Paris luxury hotel",
        "Bali resort",
        "Dubai luxury hotel"
    ];

    const images = document.querySelectorAll(".card img");

    for (let i = 0; i < images.length; i++) {
        const imageUrl = await getDestinationImage(hotelLocations[i]);
        images[i].src = imageUrl;
    }

});