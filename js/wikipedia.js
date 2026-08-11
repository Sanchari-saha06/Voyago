async function getDestinationDescription(destinationName) {
    try {
        const response = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(destinationName)}`
        );

        if (!response.ok) {
            throw new Error("Wikipedia page not found");
        }

        const data = await response.json();

        return data.extract;
    } catch (error) {
        console.error("Wikipedia Error:", error);
        return "Description not available.";
    }
}