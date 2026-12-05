const axios = require("axios");

const askGroq = async (messages) => {
    try {
        const response = await axios.post(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                model: "openai/gpt-oss-120b",
                messages: messages,
                temperature: 0.2,
                response_format: {
                    type: "json_object"
                }
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
                    "Content-Type": "application/json"
                },
                timeout: 30000
            }
        );

        const result = response.data.choices?.[0]?.message?.content;

        if (!result) {
            throw new Error("Groq returned empty response");
        }

        console.log("Groq response received successfully");

        return result;

    } catch (error) {
        console.log("Groq Status:", error.response?.status);
        console.log("Groq Error:", error.response?.data?.error?.message);
        throw error;
    }
};

module.exports = askGroq;