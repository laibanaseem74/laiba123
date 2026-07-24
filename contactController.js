const Contact = require("../models/Contact");
const sendContactEmail = require("../utils/sendEmail");

// @desc    Save a contact form message and email it to the site owner
// @route   POST /api/contact
// @access  Public
const createContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    // 1. Save the message to MongoDB
    const contact = await Contact.create({ name, email, message });

    // 2. Try to send the email notification.
    //    We don't want a broken email account to make the whole request fail -
    //    the message is already safely saved in the database either way.
    try {
      await sendContactEmail({ name, email, message });
    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
    }

    // 3. Respond to the frontend
    res.status(201).json({
      success: true,
      message: "Message received! I'll get back to you soon.",
      data: { id: contact._id },
    });
  } catch (error) {
    // Passing the error to next() sends it to our centralized errorHandler middleware
    next(error);
  }
};

module.exports = { createContact };
