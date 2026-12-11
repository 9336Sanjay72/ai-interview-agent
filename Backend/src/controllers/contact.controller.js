const Contact = require("../database/models/contact.model");

const sendMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const contact = await Contact.create({
            name,
            email,
            subject,
            message
        });

        return res.status(201).json({
            success: true,
            message: "Message submitted successfully",
            contact
        });

    } catch (error) {
        console.log("Contact Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to submit message"
        });
    }
};

module.exports = { sendMessage };