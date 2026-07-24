const nodemailer = require("nodemailer");

// A "transporter" is Nodemailer's term for the email account that sends the mail.
// This example uses Gmail, but Nodemailer supports many providers.
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // a Gmail "App Password", NOT your normal password (see notes below)
  },
});

// Sends you an email whenever someone submits the contact form.
const sendContactEmail = async ({ name, email, message }) => {
  const mailOptions = {
    from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    replyTo: email, // clicking "Reply" in your inbox replies directly to the visitor
    subject: `New portfolio message from ${name}`,
    text: `You received a new message from your portfolio:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <h2>New Contact Form Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendContactEmail;
