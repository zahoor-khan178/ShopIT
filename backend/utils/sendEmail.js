import nodemailer from 'nodemailer';

/**
 * Sends an email using Nodemailer and SMTP configurations from environment variables.
 * @param {Object} options - The email configuration options.
 * @param {string} options.email - Receiver's email address.
 * @param {string} options.subject - Email subject line.
 * @param {string} options.message - Plain text version of the message.
 * @param {string} [options.html] - Optional HTML version of the message.
 */
const sendEmail = async (options) => {
  try {
    // 1. Create a transporter object using explicit host and port configurations
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,                 // Will use 'smtp.gmail.com'
      port: parseInt(process.env.SMTP_PORT, 10) || 587, // Will use 587
      secure: false, // Must be false for Port 587 (uses TLS/STARTTLS)
      auth: {
        user: process.env.SMTP_EMAIL,              // Your Gmail address
        pass: process.env.SMTP_PASSWORD,           // Your 16-character App Password
      },
    });

    // 2. Define the email options using your specific sender variables
    const message = {
      from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_FROM_EMAIL}>`,
      to: options.email,
      subject: options.subject,
      text: options.message, 
      html: options.html || options.message, 
    };

    // 3. Send the mail
    const info = await transport.sendMail(message);
    
    console.log(`Email sent successfully: ${info.messageId}`);
    return info;

  } catch (error) {
    console.error('Error occurred while sending email:', error);
    throw new Error(`Email could not be sent. Details: ${error.message}`);
  }
};

export default sendEmail;