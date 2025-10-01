// netlify/functions/generate.js

// Use the official Google AI SDK
const { GoogleGenerativeAI } = require("@google/generative-ai");

exports.handler = async (event) => {
  // Ensure the request is a POST request.
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  // Get the Gemini API key from Netlify's environment variables.
  const apiKey = "AIzaSyAo8vVEriUaeAOcULA-wMBJgvy_hfs20Mw";
  if (!apiKey) {
    console.error("Gemini API key not found.");
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Server configuration error: API key missing." }),
    };
  }

  try {
    // Get the prompt from the request body sent by the front-end.
    const { prompt } = JSON.parse(event.body);
    if (!prompt) {
      return { statusCode: 400, body: JSON.stringify({ error: "Prompt is required." }) };
    }

    // Initialize the Gemini client
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });

    // Send the prompt to the model
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Return the model's response to the front-end
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to get response from AI." }),
    };
  }
};
