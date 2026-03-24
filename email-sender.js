require("dotenv").config();
const nodemailer = require("nodemailer");

async function sendEmail() {
    let transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        auth: {
            user: process.env.EMAIL_USER,      //  Remplace
            pass: process.env.EMAIL_PASS,         //  Mot de passe application
        },
    });

    let info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: "receiver@gmail.com",
        subject: "Test Node.js",
        text: "Hello from Node.js!",
    });

    console.log("Email sent:", info.response);
}

sendEmail();