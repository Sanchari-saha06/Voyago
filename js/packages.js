document.addEventListener("DOMContentLoaded", async () => {

    const europe = document.getElementById("package-europe");
    const maldives = document.getElementById("package-maldives");
    const japan = document.getElementById("package-japan");

    if (europe) {
        europe.src = await getDestinationImage("Hallstatt Austria");
    }

    if (maldives) {
        maldives.src = await getDestinationImage("Maldives beach resort");
    }

    if (japan) {
        japan.src = await getDestinationImage("Japan cherry blossoms");
    }
});