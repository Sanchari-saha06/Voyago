const images = document.querySelectorAll(".card img");

for (let i = 0; i < images.length; i++) {
    const imgUrl = await getDestinationImage(packageImages[i]);
    images[i].src = imgUrl;
}