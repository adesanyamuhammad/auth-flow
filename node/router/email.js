const nodemailer = require("nodemailer");

// Create a transporter using Ethereal test credentials.
// For production, replace with your actual SMTP server details.
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_HOST,
  secure: process.env.EMAIL_SECURE === "true", // Use true for port 465, false for port 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

transporter.verify((error, success) => {
  if (error) console.log(error);
  else console.log("Server is ready to take our messages");
});

// Send an email using async/await
const sendMail = async (email, subject, html) => {
  (async () => {
    const info = await transporter.sendMail({
      from: '"Auth Flow" <adesanyamuhammad01@gmail.com>',
      to: email,
      subject,
      text: "Hello world?", // Plain-text version of the message
      html,
    });

    console.log("Message sent:", info.messageId);
  })();
};

module.exports = { sendMail };
