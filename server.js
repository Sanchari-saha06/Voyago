require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// OpenRouter Client
const client = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1"
});

app.post("/api/plan-trip", async (req, res) => {

    try {

        const {
            destination,
            departure,
            duration,
            budget,
            travelDate,
            travelers,
            travelType,
            interests,
            requests
        } = req.body;

        const prompt = `
You are Voyago's professional AI Travel Planner.

Plan a complete trip.

Destination: ${destination}
Departure City: ${departure}
Duration: ${duration} days
Budget: ₹${budget} INR
Preferred Travel Date: ${travelDate}
Travelers: ${travelers}
Travel Type: ${travelType}

Interests:
${interests?.join(", ") || "None"}

Additional Requests:
${requests || "None"}

Generate:

# Trip Overview

# Flight Suggestions

# Hotel Recommendations

# Day-wise Itinerary

# Tourist Attractions

# Local Foods

# Activities

# Shopping Places

# Budget Breakdown

# Local Transportation

# Weather

# Safety Tips

# Local Customs

# Extra Travel Advice

Use beautiful Markdown formatting.
`;

        const completion = await client.chat.completions.create({
            model: "openrouter/auto",

            max_tokens: 2000,

            temperature: 0.7,

            messages: [
                {
                    role: "system",
                    content: "You are an expert travel planner."
                },
                {
                    role: "user",
                    content: prompt
                }
            ]
        });

        res.json({
            plan: completion.choices[0].message.content
        });

    }

    catch (err) {

        console.error(err);

        res.status(500).json({
            error: err.message
        });

    }

});

app.listen(3000, () => {

    console.log("Server running on http://localhost:3000");

});