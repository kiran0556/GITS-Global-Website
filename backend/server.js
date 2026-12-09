const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const ADMIN_EMAIL = "kirankumarkkr33@gmail.com"; // your email

// Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "kirankumarkkr33@gmail.com",
    pass: "ffhn budj pqgq zadz", // 16-digit Gmail App Password
  },
});

// ✅ Contact Form Route
app.post("/send", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  try {
    // Send mail to Admin
    await transporter.sendMail({
      from: `"GITS Website" <${ADMIN_EMAIL}>`,
      to: "kirankumarkkr33@gmail.com",
      subject: `New Contact Form Submission: ${subject}`,
      html: `
        <h3>New Contact Request</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
    });

    // Confirmation mail to User
    await transporter.sendMail({
      from: `"GITS" <${ADMIN_EMAIL}>`,
      to: email,
      subject: "Thanks for contacting GITS",
      html: `
        <p>Hi ${name},</p>
        <p>Thank you for reaching out. We have received your message:</p>
        <blockquote>${message}</blockquote>
        <p>Our team will reply within 1 business day.</p>
        <p>Best regards,<br/>GITS Team</p>
      `,
    });

    res.json({ success: true, message: "Your message has been sent successfully!" });
  } catch (err) {
    console.error("Contact form error:", err);
    res.status(500).json({ success: false, message: "Failed to send message. Try again later." });
  }
});

// ✅ Appointment Form Route
app.post("/send-appointment", async (req, res) => {
  const { name, email, mobile, service, message } = req.body;

  try {
    // Mail to Admin
    await transporter.sendMail({
      from: `"Website Appointment" <${ADMIN_EMAIL}>`,
      to: "kirankumarkkr33@gmail.com",
      subject: "New Online Appointment Request",
      html: `
        <h2>New Appointment Request</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Mobile:</b> ${mobile}</p>
        <p><b>Service:</b> ${service}</p>
        <p><b>Message:</b> ${message}</p>
      `,
    });

    // Confirmation mail to User
    await transporter.sendMail({
      from: `"Website Appointment" <${ADMIN_EMAIL}>`,
      to: email,
      subject: "Your Appointment Request",
      text: `Hi ${name},\n\nWe have received your appointment request for "${service}". Our team will contact you soon.\n\nThanks,\nGITS Team`,
    });

    res.json({ success: true, message: "Appointment submitted successfully!" });
  } catch (error) {
    console.error("Appointment error:", error);
    res.status(500).json({ success: false, message: "Failed to send appointment. Try again later." });
  }
});

// Default route
app.get("/", (req, res) => {
  res.send("✅ Backend is running!");
});

// Start server
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
