// // here is the setup of api of ai which will analyze our score and generate question and answer based on the score and the topic of the question

const axios = require('axios');
require("dotenv").config();

const askAi = async (message) => {
    try {
        if (!Array.isArray(message) || message.length === 0) {
            throw new Error("Message array is empty.");
        }

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-4o-mini",
                messages: message
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPEN_ROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );
        console.log("Model Used:", response.data.model);
        console.log("Provider:", response.data.provider);
        console.log("Usage:", response.data.usage);
        const content = response?.data?.choices?.[0]?.message?.content;
        if(!content || !content.trim()){
            throw new Error("Ai returned empty response");
        }
        return content;

    } 
    catch (error) {
    console.log("API Status:", error.response?.status);
    console.log("API Error:", error.response?.data?.error?.message);
    throw error;
}
};

module.exports = askAi;